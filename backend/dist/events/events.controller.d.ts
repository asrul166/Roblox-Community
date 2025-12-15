import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
export declare class EventsController {
    private readonly eventsService;
    constructor(eventsService: EventsService);
    create(createEventDto: CreateEventDto, req: any): any;
    findAll(): any;
    findOne(id: string): any;
    update(id: string, updateEventDto: Partial<CreateEventDto>, req: any): any;
    remove(id: string, req: any): any;
    joinEvent(id: string, req: any): any;
    leaveEvent(id: string, req: any): any;
}
