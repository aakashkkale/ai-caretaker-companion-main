import { createFileRoute } from '@tanstack/react-router'
import { SiteHeader, SiteFooter, wrap, eyebrow } from "@/components/site-chrome";
import {
  DataTable,
  type DataTableColumn,
} from "@/components/data-table";

export const Route = createFileRoute('/donors')({
   head: () => ({
    meta: [
      { title: "Donors & Sponsors — AAI Caretaker Trust, Mumbai", },
      { name: "description", content: "Recognising the individuals, organisations and supporters who contribute to AAI Caretaker Trust's education, healthcare and community welfare initiatives.",},
      { property: "og:title", content: "Donors & Sponsors — AAI Caretaker Trust" },
      { property: "og:description", content: "Meet the donors and sponsors supporting AAI Caretaker Trust's initiatives in education, healthcare and community welfare.", },
    ],
  }),
  component: Donors,
});

function DetailCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-6 rounded-md border-l-4 border-gold bg-secondary px-6 py-6 md:px-8 md:py-7">
      {children}
    </div>
  );
}

interface EducationRecord {
  srNo: number;
  studentName: string;
  standard: string;
  school: string;
  parentsName: string;
  sponsorship: string;
}

interface MedicalRecord {
  srNo: number;
  patientName: string;
  address: string;
  guardian: string;
  sponsorship: string;
}

interface SponsorRecord {
  srNo: number;
  donorName: string;
  amount: string;
}

const educationColumns: DataTableColumn<EducationRecord>[] = [
  {
    header: "Sr. No.",
    accessor: "srNo",
    align: "center",
  },
  {
    header: "Student Name",
    accessor: "studentName",
  },
  {
    header: "Standard / Financial Year",
    accessor: "standard",
  },
  {
    header: "School Name",
    accessor: "school",
    align: "center",
  },
  {
    header: "Parents / Guardian Name",
    accessor: "parentsName",
    align: "center",
  },
  {
    header: "Sponsorship Amount",
    accessor: "sponsorship",
    align: "right",
  },
];

const medicalColumns: DataTableColumn<MedicalRecord>[] = [
  {
    header: "Sr. No.",
    accessor: "srNo",
    align: "center",
  },
  {
    header: "Patient Name",
    accessor: "patientName",
  },
  {
    header: "Address",
    accessor: "address",
  },
  {
    header: "Parents / Guardian",
    accessor: "guardian",
  },
  {
    header: "Sponsorship Amount",
    accessor: "sponsorship",
    align: "right",
  },
];

const sponsorColumns: DataTableColumn<SponsorRecord>[] = [
  {
    header: "Sr. No.",
    accessor: "srNo",
    align: "center",
  },
  {
    header: "Donor Name",
    accessor: "donorName",
    align: "center",
  },
  {
    header: "Amount",
    accessor: "amount",
    align: "right",
  },
];

const educationRecords: EducationRecord[] = [
  {
    srNo: 1,
    studentName: "Master. Aditya Deepak Dhas",
    standard: "6th Standard (FY 2013-14)",
    school: "Jantha Welfare English High School, Vasinaka, Chembur",
    parentsName: "Ashwini Deepak Dhas",
    sponsorship: "₹5,000",
  },
  {
    srNo: 2,
    studentName: "Master. Sayyed Faaiza Zaheer",
    standard: "2nd Standard (FY 2015-16)",
    school: "St. Xavier's High School, Kasimira",
    parentsName: "Zaheer Sayyed",
    sponsorship: "₹2,040",
  },
    {
    srNo: 3,
    studentName: "Master. Aditya Deepak Dhas",
    standard: "8th Standard (FY 2015-16)",
    school: "Vinay High School (English Medium), Vasinaka, Chembur",
    parentsName: "Ashwini Deepak Dhas",
    sponsorship: "₹6,400",
  },
  {
    srNo: 4,
    studentName: "Master Shaikh Mohd. Rafiq Mohd. Salim",
    standard: "9th Standard (FY 2015-16)",
    school: "Vinay High School (Hindi Medium), Vasinaka, Chembur",
    parentsName: "Shaikh Mohd",
    sponsorship: "₹1,800",
  },
    {
    srNo: 5,
    studentName: "Master Rathod Sayam Dharmu",
    standard: "8th Standard (FY 2015-16)",
    school: "Vinay High School (English Medium), Vasinaka, Chembur",
    parentsName: "Dharmu Rathod",
    sponsorship: "₹1,800",
  },
];

const medicalRecords: MedicalRecord[] = [
  {
    srNo: 1,
    patientName: "Mr. Jitendra Vishwas Shinde",
    address: "CBD Belapur",
    guardian: "Ashwini Deepak Dhas",
    sponsorship: "₹45,900",
  },
];

const sponsorYears = [
  {
    year: "FY 2013–2014",
    records: [
      {
        srNo: 1,
        donorName: "M/s. Basanta Mech",
        amount: "₹12,000",
      },
      {
        srNo: 2,
        donorName: "Manisha B. Rupwate",
        amount: "₹14,000",
      },
      {
        srNo: 3,
        donorName: "Mr. Sudhir Juyal",
        amount: "₹10,000",
      },
      {
        srNo: 4,
        donorName: "Mr. Gautam",
        amount: "₹1,000",
      },
      {
        srNo: 5,
        donorName: "Mr. Snehal Sawant",
        amount: "₹5,000",
      },
      {
        srNo: 6,
        donorName: "Mr. Melwen",
        amount: "₹5,000",
      },
      {
        srNo: 7,
        donorName: "Mr. Danish Mukaddam",
        amount: "₹3,000",
      },
      {
        srNo: 8,
        donorName: "Mr. Rajiv Bector",
        amount: "₹5,000",
      },
    {
        srNo: 9,
        donorName: "Prof. Murali Krishnamurthy (ITB College)",
        amount: "₹1,000",
      },
    {
        srNo: 10,
        donorName: "Mr. Dhananjay Godam",
        amount: "₹900",
      },
    {
        srNo: 11,
        donorName: "Mr. Amar Ghanchi",
        amount: "₹5,000",
      },
    {
        srNo: 12,
        donorName: "Mr. Gaurav Dave",
        amount: "10,000",
      },
    ],
  },
  {
    year: "FY 2012–2013",
    records: [
      {
        srNo: 1,
        donorName: "M/s. Basanta Mech",
        amount: "₹25,000",
      },
      {
        srNo: 2,
        donorName: "M/s. Deserve Builders & Developer Ltd.",
        amount: "₹11,000",
      },
      {
        srNo: 3,
        donorName: "	M/s. Ali Raza Construction",
        amount: "₹1,500",
      },
    ],
  },
  {
    year: "FY 2011–2012",
    records: [
      {
        srNo: 1,
        donorName: "M/s. S M TELECOM",
        amount: "₹12,000",
      },
      {
        srNo: 2,
        donorName: "M/s. Lotus Power Systems",
        amount: "₹12,000",
      },
      {
        srNo: 3,
        donorName: "M/s. N RAJ Industries",
        amount: "₹5,000",
      },
      {
        srNo: 4,
        donorName: "M/s. ANAM Enterprises",
        amount: "₹6,000",
      },
      {
        srNo: 5,
        donorName: "M/s. Colour Tec Protective Coatings",
        amount: "₹1,000",
      },
      {
        srNo: 6,
        donorName: "M/s. Hari OM Power Link",
        amount: "₹3,000",
      },
      {
        srNo: 7,
        donorName: "M/s. RAJ ENTERPRISES",
        amount: "₹5,000",
      },
      {
        srNo: 8,
        donorName: "M/s. Divya Enterprises",
        amount: "₹6,000",
      },
    {
        srNo: 9,
        donorName: "Mr. Amol R Gandhi",
        amount: "₹1,000",
      },
    {
        srNo: 10,
        donorName: "M/s. City Land Realtors (P) Ltd",
        amount: "₹12,000",
      },
    {
        srNo: 11,
        donorName: "Mr. Basanta Mech",
        amount: "₹8,000",
      },
    ],
  },
];


function Donors() {
  return (
    <div className="min-h-screen bg-background text-foreground">

      <SiteHeader />

      {/* Page Introduction */}
      <section className={`${wrap} py-16 md:py-[70px]`}>
        <p className={`${eyebrow} text-primary`}>
          OUR SUPPORTERS.
        </p>

        <h1 className="mt-6 text-5xl font-semibold text-primary md:text-[52px]">
          Donors & Sponsors List.
        </h1>

        <p className="mt-6 max-w-[720px] text-[17px] leading-relaxed text-muted-foreground">
          Recognising the supporters
          who contribute to AAI Caretaker Trust's initiatives.
        </p>
      </section>

      {/* Tables */}
      <section className={`${wrap} space-y-10 pb-16`}>

        <DataTable
          title="Education Help"
          columns={educationColumns}
          rows={educationRecords}
        />

        <DataTable
          title="Medical Help"
          columns={medicalColumns}
          rows={medicalRecords}
        />

        {sponsorYears.map((year) => (
          <DataTable
            key={year.year}
            title={`Sponsor List by Cheque (${year.year})`}
            columns={sponsorColumns}
            rows={year.records}
          />
        ))}

        <section className="border-t border-border pt-10">
            <DetailCard>
                <h3 className="text-lg font-semibold text-primary">Donations to AAI CARETAKER are exempt from income tax under section 80G of the Income Tax Act, 1961.</h3>
            </DetailCard>
        </section>


      </section>

        

      <SiteFooter />

    </div>
  );
}