import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface HelpTopic {
  title: string;
  description: string;
  route?: string;
}

@Component({
  selector: 'app-help',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './help.html',
  styleUrl: './help.css'
})
export class HelpComponent {

  topics: HelpTopic[] = [
    {
      title: 'Create a Request',
      description:
        'Learn how to create, review, and submit a new GovFlow request.',
      route: '/requests/new'
    },
    {
      title: 'View Requests',
      description:
        'Search, filter, and review requests currently in GovFlow.',
      route: '/requests'
    },
    {
      title: 'Review a Request',
      description:
        'Approve, reject, or request changes for submitted requests.'
    },
    {
      title: 'Request Statuses',
      description:
        'Understand Draft, Submitted, Under Review, Approved, Rejected, and Changes Requested statuses.'
    }
  ];

}