import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'airline-app';
  selection = {
    value: 'material'  // Bu değeri dinamik olarak değiştirebilirsiniz
  };
}
