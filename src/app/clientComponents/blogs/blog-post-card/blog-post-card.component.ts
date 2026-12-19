import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatedPipe } from '../../../core/pipes/translate.pipe';

export interface BlogPostCard {
  slug: string;
  image: string;
  imageAltKey: string;
  titleKey: string;
  excerptKey: string;
  categoryKey: string;
}

@Component({
  selector: 'app-blog-post-card',
  standalone: true,
  imports: [RouterLink, TranslatedPipe],
  templateUrl: './blog-post-card.component.html',
  styleUrl: './blog-post-card.component.css'
})
export class BlogPostCardComponent {
  @Input({ required: true }) post!: BlogPostCard;
}
