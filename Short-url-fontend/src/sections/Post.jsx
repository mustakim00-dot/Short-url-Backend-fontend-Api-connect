// import { useState } from "react";
// import { api } from "../api/ApiConnect";

// const Home = () => {

//   const [longUrl, setLongUrl] = useState({
//     originalUrl: "",
//   });
//     const [loading, setLoading] = useState(false);

//     const handleFromFields  = (e) => {
//         const { name,value} = e.target;
//         setLongUrl((prev)=> ({
//             ...prev,
//             [name]: value,
//         }))
//     }

//     const handleSubmit = async () => {
//         try {
//             //setLoading(true);
//              const res = await api.post("/shorten", longUrl);
//             setLongUrl({ originalUrl: ""})
//             console.log(res);

//         } catch (error) {
//             console.log(error);

//         }
//         // finally {
//         //     setLoading(false);
//         // }

//     }

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
//       <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
//         <h1 className="text-2xl font-bold text-center mb-4 text-gray-800">
//           🔗 Short URL Generator
//         </h1>

//         {/* onSubmit={handleSubmit} */}
//         <form className="space-y-3">
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             originalUrl
//           </label>
//           <input
//             type="url"
//             placeholder="Enter your long URL..."
//             name="originalUrl"
//             value={longUrl.originalUrl}
//             onChange={(e) => handleFromFields(e)}
//             className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//             required
//           />
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
//             onClick={handleSubmit}
//           >
//             {loading ? "Generating..." : "Shorten"}
//           </button>
//         </form>
//         {shortUrl && (
//           <div className="mt-6 text-center">
//             <p className="text-gray-600">Your short URL:</p>
//             <a
//               href={shortUrl}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-blue-600 font-semibold underline break-words"
//             >
//               {shortUrl}
//             </a>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Home;

import { useState } from "react";
import { api } from "../api/ApiConnect";

const Post = () => {
  const [formData, setFormData] = useState({ originalUrl: "" });
  const [shortUrl, setShortUrl] = useState(""); // shortUrl state fix
  const [shortAllUrl, setShortAllUrl] = useState(""); // shortUrl state fix
  const [loading, setLoading] = useState(false);
  console.log(shortUrl);
  

  // handle input field
  const handleFromFields = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault(); // page reload stop
    try {
      setLoading(true);

      // backend request (api base axios instance already set)
      const res = await api.post("shorten", formData);
      //return res.data
      console.log(res);
      

      // ধরে নিচ্ছি backend থেকে আসছে { shortUrl: "abc123" }
      //setShortUrl(`${api.defaults.baseURL}/${res.data.shortUrl}`);
      setShortAllUrl(`http://localhost:7000/api/url/${res.data.data.shortCode}`);
      setShortUrl(res.data.data.shortCode);


      // reset form
      setFormData({ originalUrl: "" });
    } catch (error) {
      console.error("Error:", error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-4 text-gray-800">
          🔗 Short URL Generator
        </h1>

        {/* Form */}
        <form className="space-y-3" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Original URL
          </label>
          <input
            type="url"
            placeholder="Enter your long URL..."
            name="originalUrl"
            value={formData.originalUrl}
            onChange={handleFromFields}
            className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Generating..." : "Shorten"}
          </button>
        </form>

        {/* Show Short URL */}
        {shortUrl && (
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-3xl">Your short URL:</p>
            <a
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 text-2xl font-semibold underline break-words"
            >
              {shortUrl}
            </a>
          </div>
        )}
        {shortUrl && (
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-3xl">Your short URL:</p>
            <a
              href={shortAllUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 text-2xl font-semibold underline break-words"
            >
              {shortAllUrl}
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default Post;
