import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CreateAccount } from './components/create-account/create-account';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('todo');
}
