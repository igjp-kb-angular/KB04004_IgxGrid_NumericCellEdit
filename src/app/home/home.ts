import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IGridEditEventArgs, IgxColumnComponent } from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxGridComponent, IgxColumnComponent],
})
export class Home {
  protected readonly data = signal([
    { ID: 'ALFKI', CompanyName: 'Alfreds Futterkiste', ContactName: 'Maria Anders', Score: 330 },
    { ID: 'ANATR', CompanyName: 'Ana Trujillo Emparedados y helados', ContactName: 'Ana Trujillo', Score: 250 },
    { ID: 'ANTON', CompanyName: 'Antonio Moreno Taquería', ContactName: 'Antonio Moreno', Score: 280 },
  ]);

  protected editDone(args: IGridEditEventArgs): void {
    console.log('type of edited value: ', typeof args.newValue);
  }
}
