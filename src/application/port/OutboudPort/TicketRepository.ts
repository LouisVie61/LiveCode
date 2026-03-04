import { Ticket } from "../../../domain/entity/ticket";

export interface TicketRepository {
    createTicket(ticket: Ticket): Promise<void>;
    searchAllTickets(): Promise<Ticket[]>;
}