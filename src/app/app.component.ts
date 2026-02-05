import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DictionaryService } from './services/dictionary.service';
import { Word } from './models/word.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  word = '';
  translation = '';
  words: Word[] = [];

  // меню и FAQ
  menuOpen = false;
  showFaq = false;

  constructor(private dictionary: DictionaryService) {
    this.dictionary.getWords().subscribe(data => {
      this.words = data;
    });
  }

  addWord() {
    if (!this.word.trim() || !this.translation.trim()) return;
    this.dictionary.addWord(this.word.trim(), this.translation.trim());
    this.word = '';
    this.translation = '';
  }

  deleteWord(id: string) {
    this.dictionary.deleteWord(id);
  }

  // Меню / FAQ
  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  openFaq() {
    this.showFaq = true;
    this.menuOpen = false;
  }

  closeFaq() {
    this.showFaq = false;
  }
}
