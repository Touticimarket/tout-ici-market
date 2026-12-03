import DirectoryPage from "../components/DirectoryPage";
export const dynamic="force-dynamic";
type SearchParams={searchParams?:Promise<Record<string,string|string[]|undefined>>};
export default async function Page({searchParams}:SearchParams){
 const values=searchParams?await searchParams:{};
 return <DirectoryPage universe="electronique" filterValues={values}/>;
}
