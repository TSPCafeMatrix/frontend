import { Component } from '@angular/core';
import {MatToolbar} from '@angular/material/toolbar';
import {ToolbarComponent} from '../../../../public/presentation/components/toolbar/toolbar.component';
import {RoastProfileListComponent} from '../../components/roast-profile-list/roast-profile-list.component';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-roasting-page',
  standalone: true,
  imports: [
    MatToolbar,
    ToolbarComponent,
    RoastProfileListComponent,
    RouterLink,
    TranslateModule
  ],
  templateUrl: './roasting-page.component.html',
  styleUrl: './roasting-page.component.css'
})
export class RoastingPageComponent {

}
