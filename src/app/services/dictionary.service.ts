import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Word } from '../models/word.model';

const STORAGE_KEY = 'dictionary_words';

@Injectable({ providedIn: 'root' })
export class DictionaryService {
  private words$ = new BehaviorSubject<Word[]>(this.load());

  getWords() {
    return this.words$.asObservable();
  }

  addWord(word: string, translation: string) {
    const newWord: Word = {
      id: crypto.randomUUID(),
      word,
      translation,
      createdAt: new Date().toISOString()
    };

    const updated = [newWord, ...this.words$.value];
    this.save(updated);
  }

  deleteWord(id: string) {
    const updated = this.words$.value.filter(w => w.id !== id);
    this.save(updated);
  }

  private save(words: Word[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
    this.words$.next(words);
  }

  private load(): Word[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  }
}
