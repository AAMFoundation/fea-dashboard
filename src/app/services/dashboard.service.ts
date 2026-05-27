import { Injectable } from '@angular/core';
import {
  Kpi, BarPoint, LinePoint, RankRow, AmBar, RmGrowth,
  AmPerformance, ReasonCategory,
} from '../models/dashboard.models';

/**
 * Central data source for the FEA dashboard.
 * In a real CRM this would be backed by HTTP calls; here the values
 * are extracted from the source dashboard so the UI is fully populated.
 */
@Injectable({ providedIn: 'root' })
export class DashboardService {
  // ---------------------------------------------------------
  // TAB 1 — Inductee Arrival At Gahru
  // ---------------------------------------------------------
  inducteeKpis: Kpi[] = [
    { label: 'Induction Target', value: '115', caption: 'Week 20 invitees', accent: 'blue' },
    { label: 'Day 1 Arrivals', value: '41', caption: 'Week 20 at Gahru', accent: 'red' },
    { label: 'Arrival Rate', value: '36%', caption: 'Week 20 actual / target', accent: 'red' },
    { label: 'No-Show Rate', value: '64%', caption: '74 did not arrive', accent: 'red' },
  ];

  dropoutReasons: ReasonCategory[] = [
    { id: 1, label: 'Asked to discontinue - HR' },
    { id: 2, label: 'Asked to discontinue - Behaviour' },
    { id: 3, label: 'Health Issues' },
    { id: 4, label: 'Exams' },
    { id: 5, label: 'Another Job Opportunity' },
    { id: 6, label: 'Unsatisfactory Performance' },
    { id: 7, label: 'Did not accept extension' },
    { id: 8, label: 'Did not join induction' },
  ];

  noShowBars: BarPoint[] = [
    { label: 'W13', value: 34 },
    { label: 'W14', value: 40 },
    { label: 'W15', value: 28 },
    { label: 'W16', value: null },
    { label: 'W17', value: 25 },
    { label: 'W18', value: 28 },
    { label: 'W19', value: 25 },
    { label: 'W20', value: 64 },
  ];

  inductionWatch: RankRow[] = [
    { rank: 1, title: 'Week 20', subtitle: '74 did not arrive', value: '64%', emphasis: 'red' },
    { rank: 2, title: 'Week 14', subtitle: '30 did not arrive', value: '40%', emphasis: 'red' },
    { rank: 3, title: 'Week 13', subtitle: '39 did not arrive', value: '34%', emphasis: 'red' },
    { rank: 4, title: 'Week 12', subtitle: '12 did not arrive', value: '30%', emphasis: 'red' },
    { rank: 5, title: 'Week 15', subtitle: '21 did not arrive', value: '28%', emphasis: 'red' },
    { rank: 6, title: 'Week 18', subtitle: '11 did not arrive', value: '28%', emphasis: 'red' },
    { rank: 7, title: 'Week 19', subtitle: '19 did not arrive', value: '25%', emphasis: 'red' },
    { rank: 8, title: 'Week 17', subtitle: '20 did not arrive', value: '25%', emphasis: 'red' },
  ];

  // ---------------------------------------------------------
  // TAB 2 — Employment
  // ---------------------------------------------------------
  employmentKpis: Kpi[] = [
    { label: 'Teaching Staff', value: '1652', caption: 'Live count', accent: 'blue' },
    { label: 'Employee Retention', value: '79%', caption: 'Week 20 / click for more', accent: 'red' },
    { label: 'Employment Rate', value: 'n/a', caption: 'Add hired-from-induction source field', accent: 'blue' },
    { label: 'Teacher Net Increase', value: '-10', caption: 'Week 20 / click for more', accent: 'red' },
    { label: 'Branches / TM', value: '7.8', caption: '1704 branches / 219 TMs', accent: 'blue' },
  ];

  netIncrease: LinePoint[] = [
    { label: 'W13', value: 1779, delta: 7 },
    { label: 'W14', value: 1788, delta: 9 },
    { label: 'W15', value: 1791, delta: 17 },
    { label: 'W16', value: 1788, delta: -3 },
    { label: 'W17', value: 1768, delta: -9 },
    { label: 'W18', value: 1774, delta: -3 },
    { label: 'W19', value: 1771, delta: 2 },
    { label: 'W20', value: 1761, delta: -10 },
  ];

  tmCapacity: RankRow[] = [
    { rank: 1, title: 'Mukesh Upadhyay', subtitle: '92 TM vacancies', value: '54%', emphasis: 'red' },
    { rank: 2, title: 'Ankita Srivastava', subtitle: '19 TM vacancies', value: '48%', emphasis: 'red' },
    { rank: 3, title: 'Deepak Verma', subtitle: '56 TM vacancies', value: '47%', emphasis: 'red' },
    { rank: 4, title: 'Surbhi Chaudhary', subtitle: '18 TM vacancies', value: '45%', emphasis: 'red' },
    { rank: 5, title: 'Manikant Mishra', subtitle: '26 TM vacancies', value: '43%', emphasis: 'red' },
  ];

  /** Sub-rows shown when the top TM Capacity item is expanded */
  tmCapacityDetail = [
    'Vivek Pandey', 'Jagdish Singh', 'Satyam Vaidwan', 'Arjun Kasana',
    'Pardeep Singh', 'Vikas Prasad', 'Hemant Kanojia',
  ];

  // ---------------------------------------------------------
  // TAB 3 — Branch Performance Matrix
  // ---------------------------------------------------------
  branchKpis: Kpi[] = [
    { label: 'W 19 Attendance', value: '57%', caption: 'Latest weekly attendance', accent: 'blue' },
    { label: '4-Week Average', value: '58%', caption: 'W 16 60% / W 17 57% / W 18 56%', accent: 'blue' },
    { label: '3-Month Average', value: '59%', caption: 'Rolling 12-week attendance', accent: 'blue' },
    { label: 'Enrolment %', value: '81%', caption: '82637 students / 102240 capacity', accent: 'green' },
    { label: 'Active Branches', value: '1704', caption: 'Live branch count', accent: 'blue' },
    { label: 'BI Achievement', value: 'n/a', caption: 'Source mapping required', accent: 'amber' },
  ];

  /** Left-rail RM summary cards */
  rmSummary: RankRow[] = [
    { rank: 1, title: 'Deepak Verma', subtitle: 'Latest 61% / 12 AMs', value: '62%', emphasis: 'amber' },
    { rank: 2, title: 'Mukesh Upadhyay', subtitle: 'Latest 58% / 17 AMs', value: '61%', emphasis: 'amber' },
    { rank: 3, title: 'Manikant Mishra', subtitle: 'Latest 55% / 6 AMs', value: '60%', emphasis: 'amber' },
    { rank: 4, title: 'Ankita Srivastava', subtitle: 'Latest 51% / 4 AMs', value: '53%', emphasis: 'amber' },
    { rank: 5, title: 'Surbhi Chaudhary', subtitle: 'Latest 48% / 4 AMs', value: '51%', emphasis: 'amber' },
  ];

  amRanking: AmBar[] = [
    { name: 'Nazma Ilyas', hierarchy: 'Deepak Verma / Sudeep Bajpai', value: 53 },
    { name: 'Anam Ahsan', hierarchy: 'Deepak Verma / Sudeep Bajpai', value: 54.6 },
    { name: 'Sanjana Sharma', hierarchy: 'Deepak Verma / Deepak Verma', value: 56.2 },
    { name: 'Ashish Tiwari', hierarchy: 'Deepak Verma / Sudeep Bajpai', value: 58.3 },
    { name: 'Pawan Rai', hierarchy: 'Deepak Verma / Sudeep Bajpai', value: 59.5 },
    { name: 'Varsha Mahawar', hierarchy: 'Deepak Verma / Sudeep Bajpai', value: 60 },
    { name: 'Deepak Tripathi', hierarchy: 'Deepak Verma / Sudeep Bajpai', value: 61.8 },
    { name: 'Anurag Gahlot', hierarchy: 'Deepak Verma / Deepak Verma', value: 61.8 },
    { name: 'Gunit Dubey', hierarchy: 'Deepak Verma / Sudeep Bajpai', value: 62.3 },
    { name: 'Shubham Trivedi', hierarchy: 'Deepak Verma / Sudeep Bajpai', value: 69.4 },
    { name: 'Adnan Ahmad', hierarchy: 'Deepak Verma / Sudeep Bajpai', value: 70.2 },
    { name: 'Shikha Shukla', hierarchy: 'Deepak Verma / Sudeep Bajpai', value: 77.1 },
  ];

  areasToFocus: RankRow[] = [
    { rank: 1, title: 'Nazma Ilyas', subtitle: 'Deepak Verma', value: '53%', emphasis: 'red' },
    { rank: 2, title: 'Anam Ahsan', subtitle: 'Deepak Verma', value: '55%', emphasis: 'red' },
    { rank: 3, title: 'Sanjana Sharma', subtitle: 'Deepak Verma', value: '56%', emphasis: 'amber' },
    { rank: 4, title: 'Ashish Tiwari', subtitle: 'Deepak Verma', value: '58%', emphasis: 'amber' },
    { rank: 5, title: 'Pawan Rai', subtitle: 'Deepak Verma', value: '60%', emphasis: 'amber' },
    { rank: 6, title: 'Varsha Mahawar', subtitle: 'Deepak Verma', value: '60%', emphasis: 'amber' },
    { rank: 7, title: 'Deepak Tripathi', subtitle: 'Deepak Verma', value: '62%', emphasis: 'green' },
    { rank: 8, title: 'Anurag Gahlot', subtitle: 'Deepak Verma', value: '62%', emphasis: 'green' },
    { rank: 9, title: 'Gunit Dubey', subtitle: 'Deepak Verma', value: '62%', emphasis: 'green' },
    { rank: 10, title: 'Shubham Trivedi', subtitle: 'Deepak Verma', value: '69%', emphasis: 'green' },
  ];

  rmGrowth: RmGrowth[] = [
    {
      rm: 'Darshana V', activeBranches: 372, growth: '12.7%', pipeline: 79,
      milestone: 500, status: 'On track: +16 / month needed', onTrack: true,
      areaManagers: [],
    },
    {
      rm: 'Manikant Mishra', activeBranches: 259, growth: '9.2%', pipeline: 54,
      milestone: 450, status: 'Behind: +24 / month needed', onTrack: false,
      areaManagers: [
        { name: '1. Gopiballabh Krishna', branches: 'n/a branches', growth: 'Not available' },
        { name: '2. Ranjeet Kumar', branches: 'n/a branches', growth: 'Not available' },
        { name: '3. Saquib Khan', branches: 'n/a branches', growth: 'Not available' },
        { name: '4. Aman Kumar', branches: 'n/a branches', growth: 'Not available' },
      ],
    },
  ];

  amPerformance: AmPerformance[] = [
    { rank: 1, am: 'Shikha Shukla', state: 'Uttar Pradesh', rm: 'Deepak Verma', latest: '75%', avg4w: '74.5%' },
    { rank: 2, am: 'Adnan Ahmad', state: 'Uttar Pradesh', rm: 'Deepak Verma', latest: '70%', avg4w: '68.5%' },
    { rank: 3, am: 'Shubham Trivedi', state: 'Uttar Pradesh', rm: 'Deepak Verma', latest: '68%', avg4w: '69.3%' },
    { rank: 4, am: 'Anurag Gahlot', state: 'Uttar Pradesh', rm: 'Deepak Verma', latest: '66%', avg4w: '63.5%' },
    { rank: 5, am: 'Gunit Dubey', state: 'Uttar Pradesh', rm: 'Deepak Verma', latest: '65%', avg4w: '61.8%' },
    { rank: 6, am: 'Sanjana Sharma', state: 'Uttar Pradesh', rm: 'Deepak Verma', latest: '62%', avg4w: '56.8%' },
    { rank: 7, am: 'Deepak Tripathi', state: 'Uttar Pradesh', rm: 'Deepak Verma', latest: '59%', avg4w: '60%' },
    { rank: 8, am: 'Pawan Rai', state: 'Uttar Pradesh', rm: 'Deepak Verma', latest: '58%', avg4w: '57%' },
  ];
}
