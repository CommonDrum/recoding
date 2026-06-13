import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CodeTyper } from './code-typer/code-typer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CodeTyper],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly snippet = `function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[0];
  const left = arr.slice(1).filter(n => n < pivot);
  const right = arr.slice(1).filter(n => n >= pivot);
  return [...quickSort(left), pivot, ...quickSort(right)];
}`;
}
