import {Component, OnInit} from '@angular/core';
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexDataLabels,
  ApexFill,
  ApexLegend,
  ApexMarkers,
  ApexNonAxisChartSeries,
  ApexPlotOptions,
  ApexResponsive,
  ApexStroke,
  ApexTitleSubtitle,
  ApexTooltip,
  ApexXAxis,
  NgApexchartsModule
} from "ng-apexcharts";
import {ClientDto} from "../../../gs-api/src/models/client-dto";
import {ProduitsDto} from "../../../gs-api/src/models/produits-dto";
import {VenteDto} from "../../../gs-api/src/models/vente-dto";
import {ClientService} from "../../../Services/client.service";
import {ProduitService} from "../../../Services/produit.service";
import {VenteService} from "../../../Services/vente.service";

@Component({
  selector: 'app-dasboard',
  standalone: true,
  imports: [NgApexchartsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})


export class DashboardComponent implements OnInit{
  public chartOptions: Partial<ChartOptions>;
  public chartCirculaireOptions: Partial<ChartCirculaireOptions>;

  clients$: ClientDto[] = [];
  produits$: ProduitsDto[] = [];
  vente$: VenteDto[] = [];

  constructor(
    private clientService: ClientService,
    private ProduitService: ProduitService,
    private venteService: VenteService
  ) {

    this.chartOptions = {
      series: [
        {
          name: 'Total Vente',
          data: [850000, 970000, 1020000, 880000, 940000, 1100000, 1250000, 980000, 1050000, 1170000, 1340000, 1230000]
        }
      ],
      chart: {
        type: 'line',
        height: 400,
        toolbar: {
          show: true
        }
      },
      title: {
        text: 'Tendance des Ventes - 12 derniers mois',
        align: 'center',
        style:{
          color: '#5a5c69'
        }
      },
      xaxis: {
        categories: [
          'Mai 2024', 'Juin', 'Juil', 'Août', 'Sept', 'Oct', 'Nov',
          'Déc', 'Jan 2025', 'Fév', 'Mars', 'Avr'
        ]
      },
      stroke: {
        curve: 'smooth'
      },
      dataLabels: {
        enabled: true
      },
      tooltip: {
        theme: 'dark'
      },
      fill: {
        type: 'gradient',
        gradient: {
          shade: 'light',
          type: "vertical",
          gradientToColors: ['#008FFB','#DB2B39'],
          stops: [0, 100]
        }
      },
      markers: {
        size: 4
      }
    };

    this.chartCirculaireOptions = {
      series: [this.vente$.length, this.clients$.length, this.produits$.length,this.produits$.length],
      chart: {
        type: 'donut',
        height: 350
      },
      labels: ['Vente', 'Clients', 'Reception','Produits'],
      tooltip: {
        y: {
          formatter: (value: number, opts: any) => {
            const total = opts.w.globals.seriesTotals.reduce((a: number, b: number) => a + b, 0);
            const percent = ((value / total) * 100).toFixed(1);
            return `${percent}% - ${value.toLocaleString()} DA`;
          }
        }
      },
      dataLabels: {
        enabled: true,
        formatter: (val: number, opts: any) => {
          const value = opts.w.config.series[opts.seriesIndex];
          return `${val.toFixed(1)}%`;
        }
      },
      legend: {
        position: 'bottom',
        horizontalAlign: 'center'
      },
      plotOptions: {
        pie: {
          donut: {
            size: '65%',
            labels: {
              show: true,
              value: {
                show: true,
                formatter: (val: string) => {
                  // const value = opts.w.config.series[opts.seriesIndex];
                  return val;
                }
              },
              total: {
                show: true,
                label: 'Total',
                formatter: (w) => {
                  const total = w.config.series.reduce((a: number, b: number) => a + b, 0);
                  return `${total.toLocaleString()} DA`;
                }
              }
            }
          }
        }
      }
    };
  }
  ngOnInit(): void {
    this.findAllClients();
    this.findAllProduit();
    this.findAllVentes();
  }

  findAllProduit(): void {
    this.ProduitService.getAllProduits().subscribe({
      next: (data) => this.produits$ = data
    })
  }

  findAllClients(): void {
    this.clientService.getAllClients().subscribe({
      next: (data) => this.clients$ = data
    })
  }

  findAllVentes(): void {
    this.venteService.getAllVentes().subscribe({
      next: (data) => this.vente$ = data
    })
  }

}

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  title: ApexTitleSubtitle;
  xaxis: ApexXAxis;
  stroke: ApexStroke;
  dataLabels: ApexDataLabels;
  tooltip: ApexTooltip;
  fill: ApexFill;
  markers: ApexMarkers;
};

export type ChartCirculaireOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  responsive: ApexResponsive[];
  legend: ApexLegend;
  plotOptions: ApexPlotOptions;
  dataLabels?: ApexDataLabels;
  fill?: ApexFill;
  tooltip: ApexTooltip;
};
