import { createFileRoute } from '@tanstack/react-router';
import { SiteHeader, SiteFooter, wrap, eyebrow } from "@/components/site-chrome";
import { DataTable, type DataTableColumn,} from "@/components/data-table";

export const Route = createFileRoute('/trustees')({
   head: () => ({
   meta: [
  {
    title: "Trustees & Promoters — AAI Caretaker Trust, Mumbai",
  },
  {
    name: "description",
    content:
      "Meet the trustees, office bearers and promoters of AAI Caretaker Trust who guide the organisation's mission in education, healthcare, environmental protection and community welfare.",
  },
  {
    property: "og:title",
    content: "Trustees & Promoters — AAI Caretaker Trust",
  },
  {
    property: "og:description",
    content:
      "Learn about the trustees, office bearers and promoters behind AAI Caretaker Trust and their commitment to social welfare and community development.",
  },
],
  }),
  component: Trustees,
});

interface TrusteesRecord {
  srNo: number;
  promoterName: string;
  address: string;
  designation: string;
  PANCard: string;
}

const trusteesColumn: DataTableColumn<TrusteesRecord>[] = [
  {
    header: "Sr. No.",
    accessor: "srNo",
    align: "center",
  },
  {
    header: "Promoter Name",
    accessor: "promoterName",
  },
  {
    header: "Address",
    accessor: "address",
    align: "center",
  },
  {
    header: "Designation",
    accessor: "designation",
    align: "center",
  },
  {
    header: "PAN Card",
    accessor: "PANCard",
    align: "right",
  },
];

const trusteesRecord: TrusteesRecord[] = [
  {
    srNo: 1,
    promoterName: "Manisha Bhimrao Rupwate",
    address: "Room No. 3, Building No. 59, Lallubhaicompound, Mankhurd, Mumbai - 400043",
    designation: "President",
    PANCard: "AJYPR4030L",
  },
  {
    srNo: 2,
    promoterName: "Alex Isaac",
    address: "Room No. B-4, Ashok Nagar, Near Krishna Medical Store, Vasinaka, Chembur, Mumbai - 400 074",
    designation: "Secretary",
    PANCard: "AAPP19706E",
  },
  {
    srNo: 3,
    promoterName: "Shrikant Shivendra Mishra",
    address: "Type III, A19/219, RCF Colony, Chembur, Mumbai - 400074",
    designation: "Accountant",
    PANCard: "AFGPM3680R",
  },
  {
    srNo: 4,
    promoterName: "Ganesh Narayan Pawar",
    address: "Shivdhara Complex, Second Floor, Kaproli, New Matharan Road, Raigad Dist, New Panvel",
    designation: "Trustee",
    PANCard: "ANSPP8744R",
  },
  {
    srNo: 5,
    promoterName: "Basanta Mech.",
    address: "Bandra",
    designation: "Trustee",
    PANCard: "AIGPM0651B",
  },
    {
        srNo: 6,
        promoterName: "Anju Pawan Agarwal",
        address: "Ashok Nagar, Near Krishna Medical Store, Vasinaka, Chembur, Mumbai - 400 074",
        designation: "Trustee(Not attend meeting since 2013)",
        PANCard: "ACYPA2567Q",
    },
    {
        srNo: 7,
        promoterName: "Abdul Reheman Kamal Baig",
        address: "Ashok Nagar, Vashinaka, Chembur",
        designation: "Trustee",
        PANCard: "ALQPB9798K",
    },
    {
        srNo: 8,
        promoterName: "Pankaj Mohan",
        address: "Room No. B-17, Ashok Nagar, R. C. Marg, Near Krishna Medical Store, Chembur, Mumbai - 400074",
        designation: "Member",
        PANCard: "N/A",
    },
    {
        srNo: 9,
        promoterName: "Anil Jadhav",
        address: "Ashok Nagar, Vasinaka, Chembur",
        designation: "Member",
        PANCard: "N/A",
    },
    {
        srNo: 10,
        promoterName: "Prejit G Nair",
        address: "Kalamboli, Panvel",
        designation: "Member",
        PANCard: "AGUPN3269J",
    },
    {
        srNo: 11,
        promoterName: "Late. Shri. Ramesh H. Prasidhi",
        address: "Govandi",
        designation: "Member",
        PANCard: "N/A",
    },
    {
        srNo: 12,
        promoterName: "Dharmesh N Chawla",
        address: "Thane (W)",
        designation: "Member",
        PANCard: "N/A",
    },
    {
        srNo: 13,
        promoterName: "Priya Virkar",
        address: "Malad",
        designation: "Member",
        PANCard: "N/A",
    },
    {
        srNo: 14,
        promoterName: "Mangesh Bhaurao Bodade",
        address: "Ashok Nagar, Vasinaka, Chembur",
        designation: "Member",
        PANCard: "N/A",
    },
    {
        srNo: 15,
        promoterName: "Karan Mhole",
        address: "Nagababa Nagar, Vasinaka, Chembur",
        designation: "Member",
        PANCard: "N/A",
    },
    {
        srNo: 16,
        promoterName: "Surekha Jagtap",
        address: "Ashok Nagar, Nasik, Maharashtra",
        designation: "Member & Nasik Branch Incharge",
        PANCard: "ALYPJ3123C",
    },
    {
        srNo: 17,
        promoterName: "Muthuraj Vaniyar",
        address: "Ambernath",
        designation: "Member",
        PANCard: "N/A",
    },
    {
        srNo: 18,
        promoterName: "Mandar Kadam",
        address: "Ambernath",
        designation: "Member",
        PANCard: "N/A",
    },
    {
        srNo: 19,
        promoterName: "Pradeep Dhanawade",
        address: "Parel",
        designation: "Member",
        PANCard: "N/A",
    },
    {
        srNo: 20,
        promoterName: "Kazi Dastgir",
        address: "Kurla",
        designation: "Member",
        PANCard: "N/A",
    },
    {
        srNo: 21,
        promoterName: "Aneesh V K",
        address: "Kalina",
        designation: "Member",
        PANCard: "N/A",
    },
    {
        srNo: 22,
        promoterName: "Seeta Gupta",
        address: "Naigaon",
        designation: "Member",
        PANCard: "AYVPG4101F",
    },
];

function Trustees() {
  return (
    <div className="min-h-screen bg-background text-foreground">
        <SiteHeader />
        {/* Page Introduction */}
<section className={`${wrap} py-10 md:py-[70px]`}>
  <p className={`${eyebrow} text-primary`}>
    OUR LEADERSHIP.
  </p>

  <h1 className="mt-6 text-5xl font-semibold text-primary md:text-[52px]">
    Trustees & Promoters.
  </h1>

  <p className="mt-6 max-w-[720px] text-[17px] leading-relaxed text-muted-foreground">
    List of managing trustees, office bearers, and promoters of AAI Caretaker NGO committed to community development, education, and social welfare.
  </p>
</section>
      {/* Table */}
            <section className={`${wrap} space-y-10 pb-16`}>
                <DataTable
                    title="List of our Trustees & Members"
                    badge={`${trusteesRecord.length} Records`}
                    columns={trusteesColumn}
                    rows={trusteesRecord}
                    rowKey={(row) => row.srNo}
                    />
            </section>
        <SiteFooter />
    </div>  
      );
}
