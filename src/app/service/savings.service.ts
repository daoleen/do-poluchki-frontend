import { Service } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SavingsSummary } from '../domain/savings.summary';
import { Month } from '../enums/month';
import { Currency } from '../enums/currency';
import { SavingsStoreSummary } from '../domain/savings.store.summary';


@Service()
export class SavingsService {

    getSummary(): Observable<SavingsSummary> {
        // TODO: not implemented
        const res = new SavingsSummary(Month.JUNE, 128.4, Currency.BYN, +24, [
            new SavingsStoreSummary('Евроопт', 64.20, 100),
            new SavingsStoreSummary('Гиппо', 38.60, 58.21),
            new SavingsStoreSummary('Копеечка', 25.60, 34)
        ]);

        return of(res);
    }

}
