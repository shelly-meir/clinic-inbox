import { request } from '../models/dummy1.model';

export class RequestService {
    constructor() {}

    getAllRequests() {
        return request;
    }

    getRequestById(id: string) {
        return request.find((req) => req.id === id);
    }
}
