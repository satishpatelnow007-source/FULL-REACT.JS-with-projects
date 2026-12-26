import{react,useState,useEffect, useContext} from 'react'
import ChipsNavigationSkeleton from '../SkeletonUI/ChipsNavigationSkeleton';
import { Link } from 'react-router-dom';
import  { ThemeContext } from '../ThemeContext/Theme';

const ChipsNavigation = () => {
const [categoryData, setData] = useState([]);
const [loading,setLoading] = useState(true);
const {isLightTheme} = useContext(ThemeContext)



async function fetchdata(){
  try{
    setLoading(true);
     const apiData = await fetch(getApi());
    const data = await apiData.json();
    // console.log(data);
    setData(data);
  } catch(err){
    console.log(err);
  }finally{
      setLoading(false)
  }
    
}

   useEffect(()=>{
    fetchdata();
   }, [])

   if(loading){
     return <ChipsNavigationSkeleton/>
   }

  return (
    <div className={`gap-4 bg-white py-4 hide-scrollbar  ${isLightTheme() ? "bg-white" : "bg-black"}`}>

       <div className={`flex gap-3 overflow-x-auto px-4 whitespace-nowrap hide-scrollbar ${isLightTheme() ? "bg-white" : "bg-black"}` }>
          {categoryData.map(function (categoryObj,idx) {
        return <Link 
        key={idx}
              to={`/category/${categoryObj.slug}`}
              className={`shrink-0  cursor-pointer rounded-full border border-gray-200 ${isLightTheme() ? "bg-white" : "bg-black"}  bg-gray-50 px-5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-900 hover:text-white` } >
          {categoryObj.name}</Link>;
      })}
      
       </div>
      
    </div>
  )
}
function getApi(){
      return "https://dummyjson.com/products/categories";

}

export default ChipsNavigation;
