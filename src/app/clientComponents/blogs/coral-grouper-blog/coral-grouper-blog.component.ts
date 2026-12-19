import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslationService } from '../../../core/services/translation.service';
import { TranslatedPipe } from '../../../core/pipes/translate.pipe';

@Component({
  selector: 'app-coral-grouper-blog',
  standalone: true,
  imports: [RouterLink, TranslatedPipe],
  templateUrl: './coral-grouper-blog.component.html',
  styleUrl: '../blog-article.css'
})
export class CoralGrouperBlogComponent {
  readonly translations = inject(TranslationService);
  readonly imageUrl = 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Two_Coral_Hinds_cruising_the_reef_at_Daedalus_Reef%2C_Red_Sea%2C_Egypt_%286150879346%29.jpg/960px-Two_Coral_Hinds_cruising_the_reef_at_Daedalus_Reef%2C_Red_Sea%2C_Egypt_%286150879346%29.jpg';
}
