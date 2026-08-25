import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule
} from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class SettingsComponent {
  settingsForm: FormGroup;

  saved = false;

  constructor(private fb: FormBuilder) {
    this.settingsForm = this.fb.group({
      defaultRequestView: ['All Requests'],
      itemsPerPage: [10],
      dateFormat: ['MM/DD/YYYY'],

      compactMode: [false],
      highContrast: [false],
      reduceMotion: [false],

      emailNotifications: [true],
      browserNotifications: [true],
      taskReminders: [true],
      weeklyDigest: [false],

      autoSaveDrafts: [true],
      confirmBeforeSubmit: [true],
      confirmBeforeCancel: [true],

      sessionTimeout: ['30 minutes'],
      signOutInactive: [true]
    });
  }

  saveSettings(): void {
    const settings =
      this.settingsForm.getRawValue();

    console.log(
      'Settings saved:',
      settings
    );

    this.saved = true;

    setTimeout(() => {
      this.saved = false;
    }, 2500);
  }

  resetSettings(): void {
    this.settingsForm.reset({
      defaultRequestView: 'All Requests',
      itemsPerPage: 10,
      dateFormat: 'MM/DD/YYYY',

      compactMode: false,
      highContrast: false,
      reduceMotion: false,

      emailNotifications: true,
      browserNotifications: true,
      taskReminders: true,
      weeklyDigest: false,

      autoSaveDrafts: true,
      confirmBeforeSubmit: true,
      confirmBeforeCancel: true,

      sessionTimeout: '30 minutes',
      signOutInactive: true
    });

    this.saved = false;
  }
}