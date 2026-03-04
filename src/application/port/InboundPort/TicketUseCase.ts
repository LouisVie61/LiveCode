import { TicketDTO } from '../../dto/TicketDTO';

export interface TicketUseCase {
    createTicket(title: string, desc: string, author: string): Promise<void>;
    searchAllTickets(): Promise<TicketDTO[]>;
}