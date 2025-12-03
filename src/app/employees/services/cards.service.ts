import { Injectable, inject, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';
import { CardInterface, CardListResponse, CardResponse } from '../interfaces/cards-interfaces';

@Injectable({
  providedIn: 'root'
})

export class CardsService {
  private apiUrl = environment.apiUrl
  private http = inject(HttpClient);
  public idCard:number=0;
  public cardsListSignal = signal<CardInterface[]>([]);
  public dataCard: CardInterface = {} as CardInterface;
  
  setIdCard(id:number):void{
    this.idCard=id;
  }

  getIdCard():number{
    return this.idCard;
  }

  getDataCard(): CardInterface {
    return this.dataCard;
  }

  getAllCards(): Observable<CardListResponse> {
    return this.http.get<CardListResponse>(`${this.apiUrl}/cards`);
  }  

  getCardById(id:number){
    return this.http.get<CardResponse>(`${this.apiUrl}/cards/${id}`);
  }

  setDataCard(data: CardInterface): void {
    this.setIdCard(data.id);
    this.dataCard = data;
  }

  setAllCards() {
    this.getAllCards().subscribe(
      (respuesta) => {
        let { data: cards } = respuesta
        this.cardsListSignal.set(cards);
      });
  }

  addCard(formCard: CardInterface): Observable<CardResponse> {
      return this.http.post<CardResponse>(`${this.apiUrl}/cards`, formCard);
  }
  
  updateCard(id: number, formData: CardResponse) {
      return this.http.put<CardResponse>(`${this.apiUrl}/cards/${id}`, formData);
  
  }

}
