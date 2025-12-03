import { CardsService } from './../../services/cards.service';
import { Component, effect, inject, signal, TemplateRef, ViewChild, WritableSignal } from '@angular/core';
import { ModalDismissReasons, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { FormCardsComponent } from '../form-cards/form-cards.component';
import { CardInterface } from '../../interfaces/cards-interfaces';

@Component({
  selector: 'app-list-cards',
  imports: [FormCardsComponent],
  templateUrl: './list-cards.component.html',
  styleUrl: './list-cards.component.scss'
})
export class ListCardsComponent {
  @ViewChild('contentCards', { static: false }) modalCardsContent?: TemplateRef<any>; 
  private modalRef?: NgbModalRef;

  public CardsService = inject(CardsService);
  public cards: CardInterface[]=[];
  public card:any;

  private modalService = inject(NgbModal);
  closeResult: WritableSignal<string> = signal('');
  showForm: boolean = false;

  constructor() {
    this.CardsService.setAllCards();
    effect(() => {
      this.cards = this.CardsService.cardsListSignal();
    });
  }


  open(content: TemplateRef<any>) {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then(
      (result) => {
        this.closeResult.set(`Closed with: ${result}`);
      },
      (reason) => {
        this.closeResult.set(`Dismissed ${this.getDismissReason(reason)}`);
      },
    );
  }

  private getDismissReason(reason: any): string {
      switch (reason) {
        case ModalDismissReasons.ESC:
          return 'by pressing ESC';
        case ModalDismissReasons.BACKDROP_CLICK:
          return 'by clicking on a backdrop';
        default:
          return `with: ${reason}`;
      }
  }

  mostrarModal(id: number) {
    // console.log("Mostrar modal")
    this.CardsService.getCardById(id).subscribe({
        next: (respuesta) => {
          let { data: card } = respuesta;
          this.CardsService.setDataCard(card);
          this.card=card;
          this.modalService.open(this.modalCardsContent, { ariaLabelledBy: 'modal-basic-title' });
        },
        error: (err) => {
          // console.error("Error al obtener la tarjeta:", err);
          this.modalRef?.dismiss();
        }
    });
    this.card = Number(Math.random() * 100);
  }

  crearTarjetaModal(id: number) {
    this.CardsService.setIdCard(0)
    this.modalRef = this.modalService.open(this.modalCardsContent, { size: 'lg', ariaLabelledBy: 'modal-title' });
  }

  cerrarModal() {
    this.showForm = false;
    console.log("Entrando a cerrar lista")
    // console.log("Cerrar modal")
    this.modalRef?.close('Tarjeta guardada');
    this.CardsService.setIdCard(0);
    this.card=0;
  }
}
