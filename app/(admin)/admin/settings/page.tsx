import SettingsForm from "@/app/components/admin/settings/SettingsForm";


export default function SettingsPage(){


return (

<div className="space-y-10">


<div>

<h1 className="text-3xl font-bold">
Settings
</h1>


<p className="mt-2 text-gray-500">
Manage Royal Zahra store settings
</p>


</div>



<SettingsForm />


</div>

);


}