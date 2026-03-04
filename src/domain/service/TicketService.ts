export class TicketService {
    generateId(): string {
        const newUUID: string = crypto.randomUUID();
        return newUUID;
    }

    generateCreatedAt(): Date {
        return new Date();
    }

    private validateTile(title: string): boolean {
        if (title.length > 200) {
            throw new Error('Title is required and must be ≤ 200 characters');
        }
        return true;
    }

    private validateDesc(desc: string): boolean {
        if (desc.length > 1000) {
            throw new Error('Description is required and must be ≤ 1000 characters');
        }
        return true;
    }

    private validateAuthor(author: string): boolean {
        if (author.indexOf('@') === -1) {
            throw new Error('Author must be a valid email address');
        }
        return true;
    }

    validateTicket(title: string, desc: string, author: string): boolean {
        if(!this.validateTile(title)) return false;
        if(!this.validateDesc(desc)) return false;
        if(!this.validateAuthor(author)) return false;
        return true;
    }
}