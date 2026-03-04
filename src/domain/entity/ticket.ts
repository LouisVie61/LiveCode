import { v4 as uuidv4 } from 'uuid';

export class Ticket {
    private id: string = uuidv4();
    private title: string;
    private desc: string;
    private author: string;
    private createdAt: Date;

    constructor(id: string, title: string, desc: string, author: string) {
        this.id = id;
        this.title = title;
        this.desc = desc;
        this.author = author;
        this.createdAt = new Date();
    }

    public getId(): string {
        return this.id;
    }
    public getTitle(): string {
        return this.title;
    }
    public getDesc(): string {
        return this.desc;
    }
    public getAuthor(): string {
        return this.author;
    }
    public getCreatedAt(): Date {
        return this.createdAt;
    }

}