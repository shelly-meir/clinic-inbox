import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InboxListComponent } from './components/inbox-list/inbox-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, InboxListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Smart Inbox';
}
