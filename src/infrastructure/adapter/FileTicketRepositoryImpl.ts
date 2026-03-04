import * as fs from 'fs';
import { TicketRepository } from "../../application/port/OutboudPort/TicketRepository";
import { Ticket } from '../../domain/entity/ticket';

export class FileTicketRepositoryImpl implements TicketRepository {
    private readonly filePath: string;

    constructor(filePath: string = "tickets.json") {
        this.filePath = filePath;
        if (!fs.existsSync(this.filePath)) {
            fs.writeFileSync(this.filePath, JSON.stringify([]));
        }
    }

    private load(): Ticket[] {
        const raw = fs.readFileSync(this.filePath, 'utf-8');
        const data = JSON.parse(raw) as any[];

        return data.map(t => {
            const id = t.id ?? t._id;
            const title = t.title ?? t._title;
            const desc = t.desc ?? t._desc;
            const author = t.author ?? t._author;
            const createdAt = new Date(t.createdAt ?? t._createdAt);
            const ticket = new Ticket(id, title, desc, author);
            return ticket;
        });
    }

    private save(tickets: Ticket[]): void {
        fs.writeFileSync(this.filePath, JSON.stringify(tickets, null, 2));
    }

    async createTicket(ticket: Ticket): Promise<void> {
        const tickets = this.load();
        tickets.push(ticket);
        this.save(tickets);
    }

    async searchAllTickets(): Promise<Ticket[]> {
        return this.load();
    }
}
