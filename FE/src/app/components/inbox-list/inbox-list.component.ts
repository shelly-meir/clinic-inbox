import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RequestService } from '../../services/request.service';
import { RequestItem } from '../../models/request.interface';
import { InboxItemComponent } from '../inbox-item/inbox-item.component';

@Component({
  selector: 'app-inbox-list',
  standalone: true,
  imports: [CommonModule, InboxItemComponent],
  templateUrl: './inbox-list.component.html',
  styleUrl: './inbox-list.component.css'
})
export class InboxListComponent implements OnInit {
  requests: RequestItem[] = [];
  loading = true;
  error: string | null = null;

  constructor(private requestService: RequestService) {}

  ngOnInit(): void {
    this.loadRequests();
  }

  loadRequests(): void {
    this.requestService.getAllRequests().subscribe({
      next: (data) => {
        this.requests = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load requests';
        this.loading = false;
        console.error('Error loading requests:', err);
      }
    });
  }
}
