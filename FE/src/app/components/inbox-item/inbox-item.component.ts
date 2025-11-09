import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RequestItem } from '../../models/request.interface';

@Component({
  selector: 'app-inbox-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inbox-item.component.html',
  styleUrl: './inbox-item.component.css'
})
export class InboxItemComponent {
  @Input() request!: RequestItem;

  getIconPath(): string {
    const iconMap: { [key: string]: string } = {
      'renewal': '/assets/icons/medicine.svg',
      'freeText': '/assets/icons/message.svg',
      'labReport': '/assets/icons/icon_labs.svg'
    };
    return iconMap[this.request.type] || '/assets/icons/icon-unknown.svg';
  }

  formatTimestamp(dateString: string): string {
    const date = new Date(dateString);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();

    return `${hours}:${minutes} ${day}/${month}/${year}`;
  }

  formatSyncDuration(seconds: number): string {
    if (seconds < 60) {
      return `${seconds} sec.`;
    } else {
      const minutes = Math.floor(seconds / 60);
      return `${minutes} min.`;
    }
  }
}
