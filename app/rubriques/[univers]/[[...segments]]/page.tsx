import DirectoryPage from "../../../components/DirectoryPage";
export const dynamic="force-dynamic";
type Props={
 params:Promise<{univers:string;segments?:string[]}>;
 searchParams?:Promise<Record<string,string|string[]|undefined>>;
};
export default async function Page({params,searchParams}:Props){
 const {univers,segments}=await params;
 const filters=searchParams?await searchParams:{};
 return <DirectoryPage universe={univers} segments={segments??[]} filterValues={filters}/>;
}
