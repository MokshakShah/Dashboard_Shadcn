// import { Payment,columns } from "./columns";
// import { DataTable } from "./data-table";

// const getData = async (): Promise<Payment> => {
//   return [
//     {
//       id: "180ba21e551",
//       amount: 956,
//       status: "failed",
//       username: "Holly Mcdaniel",
//       email: "rflynn@sutton.com",
//     },
//     {
//       id: "5e2e02602a0",
//       amount: 938,
//       status: "failed",
//       username: "Russell Neal",
//       email: "danielle64@yahoo.com",
//     },
//     {
//       id: "5933a9b91a0",
//       amount: 342,
//       status: "pending",
//       username: "Cheryl Savage",
//       email: "fsimmons@hotmail.com",
//     },
//     {
//       id: "48e38881769",
//       amount: 601,
//       status: "failed",
//       username: "Jennifer Dunlap",
//       email: "michaelortega@fischer.com",
//     },
//     {
//       id: "76fdebe4fd0",
//       amount: 568,
//       status: "pending",
//       username: "Molly Cook",
//       email: "debra04@hotmail.com",
//     },
//     {
//       id: "9a229ff5667",
//       amount: 381,
//       status: "failed",
//       username: "Bruce Perez",
//       email: "kimberlyherrera@padilla.com",
//     },
//     {
//       id: "3d08e011ce0",
//       amount: 239,
//       status: "pending",
//       username: "Jerome Booth",
//       email: "dominique75@bernard-becker.info",
//     },
//     {
//       id: "b632816fcab",
//       amount: 680,
//       status: "success",
//       username: "Emily Greer",
//       email: "oliviawheeler@orozco.org",
//     },
//     {
//       id: "30a975e1293",
//       amount: 550,
//       status: "success",
//       username: "Nicole Kelly",
//       email: "codyarroyo@gmail.com",
//     },
//     {
//       id: "feb5407f282",
//       amount: 481,
//       status: "success",
//       username: "Brianna Adams",
//       email: "rmaddox@gmail.com",
//     },
//     {
//       id: "430ca4a0731",
//       amount: 270,
//       status: "pending",
//       username: "Teresa Harris",
//       email: "jenniferwatson@barnes-dyer.info",
//     },
//     {
//       id: "ada280d8679",
//       amount: 700,
//       status: "success",
//       username: "Michelle Lutz",
//       email: "qsmith@lee.com",
//     },
//     {
//       id: "f03f3f1a520",
//       amount: 559,
//       status: "failed",
//       username: "Jennifer Dalton",
//       email: "angelacarter@lopez.com",
//     },
//     {
//       id: "11fc490f78e",
//       amount: 894,
//       status: "success",
//       username: "Dr. Cynthia Watts",
//       email: "ytaylor@russell-harrison.com",
//     },
//     {
//       id: "d8bb9546f95",
//       amount: 849,
//       status: "pending",
//       username: "James Henderson",
//       email: "martinezjames@mathis.biz",
//     },
//     {
//       id: "1b8e5848723",
//       amount: 101,
//       status: "pending",
//       username: "Gabriel Carlson",
//       email: "jaredwilliams@lewis.com",
//     },
//     {
//       id: "36f7c2017fd",
//       amount: 180,
//       status: "pending",
//       username: "Madison Logan",
//       email: "hickstracy@gmail.com",
//     },
//     {
//       id: "629d67ebb09",
//       amount: 969,
//       status: "success",
//       username: "Lisa Alexander",
//       email: "joshua47@fletcher-tanner.com",
//     },
//     {
//       id: "6ca2541f488",
//       amount: 764,
//       status: "success",
//       username: "Michael Wilson",
//       email: "sarah89@allen.biz",
//     },
//     {
//       id: "777442acddd",
//       amount: 552,
//       status: "success",
//       username: "Anthony Ponce",
//       email: "murphyemily@griffith.net",
//     },
//     {
//       id: "7f94e1f8bc7",
//       amount: 130,
//       status: "success",
//       username: "Jocelyn Fernandez",
//       email: "kfry@yahoo.com",
//     },
//     {
//       id: "f189a023358",
//       amount: 743,
//       status: "failed",
//       username: "Charles Montgomery",
//       email: "leejeremy@hotmail.com",
//     },
//     {
//       id: "85e442fec1a",
//       amount: 602,
//       status: "pending",
//       username: "Robert Grant",
//       email: "cherylwong@aguilar-ware.info",
//     },
//     {
//       id: "211dcab3157",
//       amount: 259,
//       status: "success",
//       username: "Julian Harris",
//       email: "jeffery70@yahoo.com",
//     },
//     {
//       id: "0427e7619ef",
//       amount: 238,
//       status: "failed",
//       username: "Kimberly Freeman",
//       email: "pamelamahoney@donovan-taylor.com",
//     },
//   ];
// };


// const PaymentPage  =async () => {

    
//       const data = await getData();
//       return (
//       <div className="">
//         <div className="mb-8 px-4 py-3 bg-secondary rounded-md">
//           <h1 className="font-semibold">All Payments</h1>
//         </div>
//         <DataTable columns={columns} data={data}/>
//       </div>
      
      
      
//       )
//       };

// export default PaymentPage;

import { columns, Payment } from "./columns"
import { DataTable } from "./data-table"

async function getData(): Promise<Payment[]> {
  
  return [
   {
      id: "180ba21e551",
      amount: 956,
      status: "failed",
      username: "Holly Mcdaniel",
      email: "rflynn@sutton.com",
    },
    {
      id: "5e2e02602a0",
      amount: 938,
      status: "failed",
      username: "Russell Neal",
      email: "danielle64@yahoo.com",
    },
    {
      id: "5933a9b91a0",
      amount: 342,
      status: "pending",
      username: "Cheryl Savage",
      email: "fsimmons@hotmail.com",
    },
    {
      id: "48e38881769",
      amount: 601,
      status: "failed",
      username: "Jennifer Dunlap",
      email: "michaelortega@fischer.com",
    },
    {
      id: "76fdebe4fd0",
      amount: 568,
      status: "pending",
      username: "Molly Cook",
      email: "debra04@hotmail.com",
    },
    {
      id: "9a229ff5667",
      amount: 381,
      status: "failed",
      username: "Bruce Perez",
      email: "kimberlyherrera@padilla.com",
    },
    {
      id: "3d08e011ce0",
      amount: 239,
      status: "pending",
      username: "Jerome Booth",
      email: "dominique75@bernard-becker.info",
    },
    {
      id: "b632816fcab",
      amount: 680,
      status: "success",
      username: "Emily Greer",
      email: "oliviawheeler@orozco.org",
    },
    {
      id: "30a975e1293",
      amount: 550,
      status: "success",
      username: "Nicole Kelly",
      email: "codyarroyo@gmail.com",
    },
    {
      id: "feb5407f282",
      amount: 481,
      status: "success",
      username: "Brianna Adams",
      email: "rmaddox@gmail.com",
    },
    {
      id: "430ca4a0731",
      amount: 270,
      status: "pending",
      username: "Teresa Harris",
      email: "jenniferwatson@barnes-dyer.info",
    },
    {
      id: "ada280d8679",
      amount: 700,
      status: "success",
      username: "Michelle Lutz",
      email: "qsmith@lee.com",
    },
    {
      id: "f03f3f1a520",
      amount: 559,
      status: "failed",
      username: "Jennifer Dalton",
      email: "angelacarter@lopez.com",
    },
    {
      id: "11fc490f78e",
      amount: 894,
      status: "success",
      username: "Dr. Cynthia Watts",
      email: "ytaylor@russell-harrison.com",
    },
    {
      id: "d8bb9546f95",
      amount: 849,
      status: "pending",
      username: "James Henderson",
      email: "martinezjames@mathis.biz",
    },
    {
      id: "1b8e5848723",
      amount: 101,
      status: "pending",
      username: "Gabriel Carlson",
      email: "jaredwilliams@lewis.com",
    },
    {
      id: "36f7c2017fd",
      amount: 180,
      status: "pending",
      username: "Madison Logan",
      email: "hickstracy@gmail.com",
    },
    {
      id: "629d67ebb09",
      amount: 969,
      status: "success",
      username: "Lisa Alexander",
      email: "joshua47@fletcher-tanner.com",
    },
    {
      id: "6ca2541f488",
      amount: 764,
      status: "success",
      username: "Michael Wilson",
      email: "sarah89@allen.biz",
    },
    {
      id: "777442acddd",
      amount: 552,
      status: "success",
      username: "Anthony Ponce",
      email: "murphyemily@griffith.net",
    },
    {
      id: "7f94e1f8bc7",
      amount: 130,
      status: "success",
      username: "Jocelyn Fernandez",
      email: "kfry@yahoo.com",
    },
    {
      id: "f189a023358",
      amount: 743,
      status: "failed",
      username: "Charles Montgomery",
      email: "leejeremy@hotmail.com",
    },
    {
      id: "85e442fec1a",
      amount: 602,
      status: "pending",
      username: "Robert Grant",
      email: "cherylwong@aguilar-ware.info",
    },
    {
      id: "211dcab3157",
      amount: 259,
      status: "success",
      username: "Julian Harris",
      email: "jeffery70@yahoo.com",
    },
    {
      id: "0427e7619ef",
      amount: 238,
      status: "failed",
      username: "Kimberly Freeman",
      email: "pamelamahoney@donovan-taylor.com",
    },
  ];
};

export default async function DemoPage() {
  const data = await getData()

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  )
}