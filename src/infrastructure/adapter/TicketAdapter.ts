
import { Request, Response } from 'express';
import { TicketRepository } from '../../application/port/OutboudPort/TicketRepository';
import { TicketUseCase } from '../../application/port/InboundPort/TicketUseCase';

export class TicketAdapter {
    constructor(
        private readonly ticketRepository: TicketRepository,
        private readonly ticketUseCase: TicketUseCase
    ) {}

    @Postmapping('/tickets')
    async createTicket(request: Request, response: Response): Promise<void> {
        const headers: Headers = new Headers();
        headers.set('Content-Type', 'application/json');
        headers.set('Accept', 'application/json');

        const { title, desc, author } = request.body;
        const result = await this.ticketUseCase.createTicket(title, desc, author);
        if (result instanceof Error) {
            response.status(400).json({ message: result.message });
            return; 
        }
        response.status(201).json({ message: 'Ticket created successfully' });
    }

    @Getmapping('/tickets')
    async searchAllTickets(request: Request, response: Response): Promise<void> {
        const tickets = await this.ticketUseCase.searchAllTickets();
        response.status(200).json(tickets);
    }
}