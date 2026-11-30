import { Component } from '@angular/core';
import {SearchResultsCard} from '../../components/search-results-card/search-results-card';

@Component({
  selector: 'app-search-results-page',
  imports: [SearchResultsCard],
  templateUrl: './search-results-page.html',
  styleUrl: './search-results-page.css',
})
export class SearchResultsPage {}
