type Package = {
  id: number;
  name: string;
  duration: string;
  price: number;
  status: string;
};


type PackageTableProps = {

  packages: Package[];

  onDeletePackage: (id: number) => void;

  onEditPackage: (pkg: Package) => void;

  onViewPackage: (id: number) => void;

};



export default function PackageTable({

  packages,

  onDeletePackage,

  onEditPackage,

  onViewPackage,

}: PackageTableProps) {



  return (

    <div className="bg-white rounded-xl shadow overflow-hidden">


      <table className="w-full">


        <thead className="bg-blue-950 text-white">


          <tr>


            <th className="text-left p-4">
              Package
            </th>


            <th className="text-left p-4">
              Duration
            </th>


            <th className="text-left p-4">
              Price
            </th>


            <th className="text-left p-4">
              Status
            </th>


            <th className="text-left p-4">
              Action
            </th>


          </tr>


        </thead>




        <tbody>


          {packages.map((pkg)=>(


            <tr

              key={pkg.id}

              className="border-b hover:bg-gray-50"

            >


              <td className="p-4 font-medium">

                {pkg.name}

              </td>



              <td className="p-4">

                {pkg.duration}

              </td>




              <td className="p-4">

                SAR {pkg.price}

              </td>




              <td className="p-4">


                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">

                  {pkg.status}

                </span>


              </td>




              <td className="p-4 flex gap-2">


                <button

                  onClick={()=>
                    onViewPackage(pkg.id)
                  }

                  className="bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700"

                >

                  View

                </button>





                <button

                  onClick={()=>
                    onEditPackage(pkg)
                  }

                  className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700"

                >

                  Edit

                </button>





                <button

                  onClick={()=>
                    onDeletePackage(pkg.id)
                  }

                  className="bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700"

                >

                  Delete

                </button>




              </td>



            </tr>


          ))}


        </tbody>



      </table>



    </div>


  );

}