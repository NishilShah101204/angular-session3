import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {Detail} from '../detail/detail.js'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Detail,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('sample');
  name:string = '';
  enteredName:string = '';
  handleOnClick(){
    this.enteredName  = this.name;
  }
}
