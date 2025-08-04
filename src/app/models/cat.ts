export type CatProps = {
    id: string; 
    tags: string[];
    created_at: Date;
    url: string;
    mimetype: string;
}

export class Cat {
    private id: string;
    private tags: string[];
    private created_at: Date;
    private url: string;
    private mimetype: string;

    constructor(data: CatProps) {
        this.id = data.id;
        this.tags = data.tags;
        this.created_at = data.created_at;
        this.url = data.url;
        this.mimetype = data.mimetype;
    }

    // Getters
    public getId(): string {
        return this.id;
    }

    public getTags(): string[] {
        return this.tags;
    }

    public getCreatedAt(): Date {
        return this.created_at;
    }

    public getUrl(): string {
        return this.url;
    }

    public getMimetype(): string {
        return this.mimetype;
    }

    // Setters
    public setId(id: string): void {
        this.id = id;
    }

    public setTags(tags: string[]): void {
        this.tags = tags;
    }

    public setCreatedAt(createdAt: Date): void {
        this.created_at = createdAt;
    }

    public setUrl(url: string): void {
        this.url = url;
    }

    public setMimetype(mimetype: string): void {
        this.mimetype = mimetype;
    }
}
