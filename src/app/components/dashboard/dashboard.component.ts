import {Component} from '@angular/core';
import {NgApexchartsModule} from "ng-apexcharts";
import {
  ApexAxisChartSeries,
  ApexNonAxisChartSeries,
  ApexResponsive,
  ApexChart,
  ApexXAxis,
  ApexDataLabels,
  ApexStroke,
  ApexTitleSubtitle,
  ApexTooltip,
  ApexFill,
  ApexLegend,
  ApexMarkers,
  ApexPlotOptions
} from 'ng-apexcharts';
import {ClientDto} from "../../../gs-api/src/models/client-dto";
import {Observable} from "rxjs";
import {ProduitsDto} from "../../../gs-api/src/models/produits-dto";
import {VenteDto} from "../../../gs-api/src/models/vente-dto";
@Component({
  selector: 'app-dasboard',
  standalone: true,
  imports: [NgApexchartsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})


export class DashboardComponent {
  public chartOptions: Partial<ChartOptions>;
  public chartCirculaireOptions: Partial<ChartCirculaireOptions>;

  clients$: ClientDto[] = [];
  produits$: ProduitsDto[] = [];
  vente$: VenteDto[] = [];

  constructor() {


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
      series: [250000, 700000, 100000,90000],
      chart: {
        type: 'donut',
        height: 350
      },
      labels: ['Inscription', 'Scolarité', 'Apee','Autres'],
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
  ngOnInit(): void {}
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
