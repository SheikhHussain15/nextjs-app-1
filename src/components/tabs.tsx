export default function Tabs(){
    return(
        <div className="font-sans p-4">
    <ul className="flex">
        <li id="homeTab"
            className="tab text-blue-600 font-bold text-base text-center bg-gray-50 py-3 px-6 border-b-2 border-blue-600 cursor-pointer transition-all">
            Home
        </li>
        <li id="contentTab"
            className="tab text-gray-600 font-semibold text-base text-center hover:bg-gray-50 py-3 px-6 border-b-2 cursor-pointer transition-all">
            Content
        </li>
        <li id="profileTab"
            className="tab text-gray-600 font-semibold text-base text-center hover:bg-gray-50 py-3 px-6 border-b-2 cursor-pointer transition-all">
            Profile
        </li>
    </ul>

    <div id="homeContent" className="tab-content max-w-2xl block mt-8">
        <h4 className="text-lg font-bold text-gray-600">Home</h4>
        <p className="text-sm text-gray-600 mt-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sed auctor auctor arcu, at fermentum dui.
            Maecenas vestibulum a turpis in lacinia.
            Proin aliquam turpis at erat venenatis malesuada.
        </p>
    </div>
    <div id="contentContent" className="tab-content max-w-2xl hidden mt-8">
        <h4 className="text-lg font-bold text-gray-600">Content</h4>
        <p className="text-sm text-gray-600 mt-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sed auctor auctor arcu, at fermentum dui.
            Maecenas vestibulum a turpis in lacinia.
            Proin aliquam turpis at erat venenatis malesuada.
            Sed semper, justo vitae consequat fermentum, felis diam posuere ante, sed fermentum quam justo in dui.
        </p>
    </div>
    <div id="profileContent" className="tab-content max-w-2xl hidden mt-8">
        <h4 className="text-lg font-bold text-gray-600">Profile</h4>
        <p className="text-sm text-gray-600 mt-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sed auctor auctor arcu, at fermentum dui.
            Maecenas vestibulum a turpis in lacinia.
        </p>
    </div>
</div>
    )
}