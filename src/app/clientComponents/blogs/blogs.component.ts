import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { TranslatedPipe } from '../../core/pipes/translate.pipe';
import { Meta, Title } from '@angular/platform-browser';
import { TranslationService } from '../../core/services/translation.service';
import { BlogPostCard, BlogPostCardComponent } from './blog-post-card/blog-post-card.component';

@Component({
  selector: 'app-blogs',
  standalone: true,
  imports: [CommonModule, TranslatedPipe, BlogPostCardComponent],
  templateUrl: './blogs.component.html',
  styleUrl: './blogs.component.css'
})
export class BlogsComponent {
  readonly translations = inject(TranslationService);
  readonly heroImage = 'https://upload.wikimedia.org/wikipedia/commons/0/07/Two_Coral_Hinds_cruising_the_reef_at_Daedalus_Reef%2C_Red_Sea%2C_Egypt_%286150879346%29.jpg';

  readonly blogs: BlogPostCard[] = [
    {
      slug: 'yellowfin-tuna',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Yellowfin_Tuna_Catch.jpg/960px-Yellowfin_Tuna_Catch.jpg',
      imageAltKey: 'BLOGS.ARTICLES.TUNA.IMAGE_ALT',
      titleKey: 'BLOGS.ARTICLES.TUNA.TITLE',
      excerptKey: 'BLOGS.ARTICLES.TUNA.EXCERPT',
      categoryKey: 'BLOGS.CATEGORY.TUNA'
    },
    {
      slug: 'red-sea-grouper',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Two_Coral_Hinds_cruising_the_reef_at_Daedalus_Reef%2C_Red_Sea%2C_Egypt_%286150879346%29.jpg/960px-Two_Coral_Hinds_cruising_the_reef_at_Daedalus_Reef%2C_Red_Sea%2C_Egypt_%286150879346%29.jpg',
      imageAltKey: 'BLOGS.ARTICLES.GROUPER.IMAGE_ALT',
      titleKey: 'BLOGS.ARTICLES.GROUPER.TITLE',
      excerptKey: 'BLOGS.ARTICLES.GROUPER.EXCERPT',
      categoryKey: 'BLOGS.CATEGORY.GROUPER'
    }
  ];

  constructor(private meta: Meta, private title: Title) {}
  
  ngOnInit(): void {
    this.title.setTitle('Red Sea Fishing Stories | Trophy Catch');
    
    this.meta.updateTag({
      name: 'description',
      content: 'Fishing stories and practical guides to yellowfin tuna and Red Sea reef fish from Trophy Catch in Hurghada.'
    });
    
    this.meta.updateTag({
      name: 'keywords',
      content: 'Red Sea fishing blog, yellowfin tuna, coral grouper, Hurghada fishing, Trophy Catch'
    });
  }
    
}
