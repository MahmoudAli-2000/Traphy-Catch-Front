import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslationService } from '../../../core/services/translation.service';
import { TranslatedPipe } from '../../../core/pipes/translate.pipe';

@Component({
  selector: 'app-yellowfin-tuna-blog',
  standalone: true,
  imports: [RouterLink, TranslatedPipe],
  templateUrl: './yellowfin-tuna-blog.component.html',
  styleUrl: '../blog-article.css'
})
export class YellowfinTunaBlogComponent {
  readonly translations = inject(TranslationService);
  readonly imageUrl = 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Yellowfin_Tuna_Catch.jpg/960px-Yellowfin_Tuna_Catch.jpg';
}
