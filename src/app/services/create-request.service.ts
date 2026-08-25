import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import {
  GovRequest,
  RequestPriority,
  RequestService
} from './request.service';

export interface CreateRequestData {
  title: string;
  type: string;
  department: string;
  priority: RequestPriority;
  requestedDate: string;
  estimatedCost: number;
  description: string;
  justification: string;
}

@Injectable({
  providedIn: 'root'
})
export class CreateRequestService {

  constructor(
    private requestService: RequestService
  ) {}

  createRequest(
    data: CreateRequestData
  ): Observable<GovRequest> {

    return this.requestService
      .createRequest({
        title: data.title,
        type: data.type,
        department: data.department,
        priority: data.priority,
        requestedDate: data.requestedDate,
        estimatedCost: Number(
          data.estimatedCost || 0
        ),
        description: data.description,
        justification: data.justification
      });

  }

  saveDraft(
    data: CreateRequestData
  ): Observable<GovRequest> {

    return this.requestService
      .saveDraft({
        title:
          data.title ||
          'Untitled Request',

        type: data.type,
        department: data.department,
        priority: data.priority,
        requestedDate: data.requestedDate,

        estimatedCost:
          Number(
            data.estimatedCost || 0
          ),

        description: data.description,
        justification: data.justification
      });

  }

}