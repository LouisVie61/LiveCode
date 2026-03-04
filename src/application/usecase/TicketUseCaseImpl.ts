import { TicketDTO } from '../dto/TicketDTO';
import { Ticket } from '../../domain/entity/ticket';
import { TicketRepository } from '../port/OutboudPort/TicketRepository';
import { TicketUseCase } from '../port/InboundPort/TicketUseCase';
import { TicketService } from '../../domain/service/TicketService';

export class TicketUseCaseImpl implements TicketUseCase {
    constructor (
        private readonly ticketRepository: TicketRepository,
        private readonly ticketService: TicketService
    ) {}

    private toDTO(ticket: Ticket): TicketDTO {
        return {
            id: ticket.getId(),
            title: ticket.getTitle(),
            desc: ticket.getDesc(),
            author: ticket.getAuthor(),
            createdAt: ticket.getCreatedAt(),
        };
    }  

    async createTicket(title: string, desc: string, author: string): Promise<void> {
        if (!this.ticketService.validateTicket(title, desc, author)) {
            throw new Error('Please check again');
        }
        const id = this.ticketService.generateId();
        const ticket = new Ticket(id, title, desc, author);
        await this.ticketRepository.createTicket(ticket);
    }

    async searchAllTickets(): Promise<TicketDTO[]> {
        const tickets = await this.ticketRepository.searchAllTickets();
        return tickets.map(ticket => this.toDTO(ticket)); 
    }
}