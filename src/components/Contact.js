const Contact = ()  =>{
return (
    <div className="flex flex-col items-center justify-center py-12 px-4 bg-slate-300 min-h-[70vh]">
        <div className="w-full max-w-xl bg-slate-400 rounded-xl shadow-2xl p-8 md:p-10 border border-orange-400 text-white text-center">
            
            <h1 className="text-2xl font-bold text-black mb-4 border-b-2 border-black pb-2">
                Contact Us
            </h1>
            
            
            <p className="text-black leading-relaxed text-lg mb-6 text-left">
                This is the Contact Page for the Bite Box application. You can reach us through the channels below for any support, feedback, or inquiries related to the project architecture or functionality. Suggest a feature, or understand how specific parts of the application were built, feel free to connect. I’m always open to discussions about React, Tailwind CSS, state management, API design, or any aspect of the development process behind Bite Box. Your feedback helps me improve the project and continue learning as a developer.
            </p>

            <div className="space-y-3 text-left w-full max-w-xs mx-auto">
                <p className="text-sm font-medium text-gray-200 ml-12">
                    📧 Email: <span className="text-black">rishabhpandey151220012@gmail.com</span>
                </p>
                <p className="text-sm font-medium text-gray-200 ml-12">
                    📞 Phone: <span className="text-black">+91 8303068...</span>
                </p>
            </div>

        </div>
    </div>
);
};
    
export default Contact ;