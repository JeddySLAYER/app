import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { UseGuards } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ChatService } from './chat.service';
import { CreateMessageDto } from './dto/create-message.dto';

@WebSocketGateway({
  cors: {
    origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:3000', 'http://localhost:3001'],
    credentials: true,
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(
    private chatService: ChatService,
    private jwtService: JwtService,
  ) {}

  async handleConnection(client: Socket) {
    try {
      const token = client.handshake.auth.token;
      if (!token) {
        client.disconnect();
        return;
      }

      const payload = this.jwtService.verify(token);
      client.data.userId = payload.sub;
      client.data.userRole = payload.role;

      console.log(`Client connected: ${client.id}, User: ${client.data.userId}`);
    } catch (error) {
      console.log('Invalid token, disconnecting client');
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('join_booking_room')
  async handleJoinRoom(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { bookingId: string },
  ) {
    const { bookingId } = data;
    const userId = client.data.userId;

    try {
      // Verify user has access to this booking
      const messages = await this.chatService.getMessages(bookingId, userId);
      
      // Join the room
      client.join(`booking_${bookingId}`);
      
      // Send existing messages
      client.emit('messages_history', messages);
      
      console.log(`User ${userId} joined booking room ${bookingId}`);
    } catch (error) {
      client.emit('error', { message: 'Access denied to this booking' });
    }
  }

  @SubscribeMessage('send_message')
  async handleMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: CreateMessageDto & { bookingId: string },
  ) {
    const { bookingId, ...messageData } = data;
    const userId = client.data.userId;

    try {
      const message = await this.chatService.createMessage(bookingId, userId, messageData);
      
      // Broadcast to all clients in the booking room
      this.server.to(`booking_${bookingId}`).emit('new_message', message);
      
      console.log(`Message sent in booking ${bookingId} by user ${userId}`);
    } catch (error) {
      client.emit('error', { message: 'Failed to send message' });
    }
  }

  @SubscribeMessage('typing')
  async handleTyping(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { bookingId: string; isTyping: boolean },
  ) {
    const { bookingId, isTyping } = data;
    const userId = client.data.userId;

    // Broadcast typing status to other users in the room
    client.to(`booking_${bookingId}`).emit('typing', {
      userId,
      isTyping,
    });
  }

  @SubscribeMessage('mark_as_read')
  async handleMarkAsRead(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { bookingId: string },
  ) {
    const { bookingId } = data;
    const userId = client.data.userId;

    try {
      await this.chatService.markAsRead(bookingId, userId);
      
      // Notify other users in the room
      client.to(`booking_${bookingId}`).emit('messages_read', {
        userId,
        bookingId,
      });
    } catch (error) {
      client.emit('error', { message: 'Failed to mark messages as read' });
    }
  }
}