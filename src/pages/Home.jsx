// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link, useSearchParams } from "react-router-dom";
// import { fetchHotels } from "../features/hotels/hotelSlice";
// import HotelCard from "../components/HotelCard";
// import { Helmet } from "react-helmet-async";

// const PAGE_SIZE = 5;
// const categories = ["Luxury Hotels","Budget Hotels","Resorts","Beach Hotels","Business Hotels","Family Hotels"];
// const locations = ["Chennai","Bangalore","Coimbatore","Ooty","Madurai","Kodaikanal","Pondicherry"];

// export default function Home() {
//   const dispatch = useDispatch();
//   const [params,setParams] = useSearchParams();
//   const { items,total,loading,error } = useSelector((state)=>state.hotels);
//   const [search,setSearch] = useState(params.get("search") || "");
//   const [category,setCategory] = useState("");
//   const [location,setLocation] = useState("");
//   const [minPrice,setMinPrice] = useState("");
//   const [maxPrice,setMaxPrice] = useState("");
//   const [rating,setRating] = useState("");
//   const [sort,setSort] = useState("latest");
//   const [page,setPage] = useState(1);
//   const [grid,setGrid] = useState(false);
//   const [filterError,setFilterError] = useState("");

//   useEffect(()=>{ setSearch(params.get("search") || ""); },[params]);
//   useEffect(()=>{
//     dispatch(fetchHotels({search,category,location,minPrice,maxPrice,rating,sort,limit:PAGE_SIZE,offset:(page-1)*PAGE_SIZE}));
//   },[dispatch,search,category,location,minPrice,maxPrice,rating,sort,page]);

//   const clearFilters = ()=>{
//     setCategory("");setLocation("");setMinPrice("");setMaxPrice("");setRating("");setSearch("");setParams({});
//     setPage(1);setFilterError("");
//   };
//   const applyPrice = (e)=>{
//     e.preventDefault();
//     if(minPrice && maxPrice && Number(minPrice)>Number(maxPrice)){setFilterError("Minimum price cannot exceed maximum price.");return;}
//     setFilterError("");setPage(1);
//   };
//   const pages=Math.max(1,Math.ceil(total/PAGE_SIZE));

//   return <>
//     <Helmet><title>Hotel|Nestique Hotel</title><meta name="description" content="Browse and manage hotel listings."/></Helmet>
//     <section className="category-banner"><div><h1>Hotels</h1><p>Find your perfect stay from our hotel collection</p></div></section>
//     <main className="main-content" id="hotels">
//       <div className="listing-toolbar"><strong>{total} hotels found</strong><div className="toolbar-right">
//         <label>Sort by <select value={sort} onChange={e=>{setSort(e.target.value);setPage(1);}}><option value="latest">Latest</option><option value="price_low">Price: Low to High</option><option value="price_high">Price: High to Low</option><option value="rating">Best rated</option></select></label>
//         <button className={!grid?"view-toggle active":"view-toggle"} onClick={()=>setGrid(false)} title="List view">☷</button>
//         <button className={grid?"view-toggle active":"view-toggle"} onClick={()=>setGrid(true)} title="Grid view">▦</button>
//         <Link to="/add" className="primary-btn small">+ Add Hotel</Link>
//       </div></div>
//       <div className="listing-layout">
//         <aside className="filters" id="filters">
//           <h3>Related items</h3>
//           <div className="filter-group"><h4>Categories</h4>
//             {categories.map(c=><label className="check-line" key={c}><input type="radio" name="category" checked={category===c} onChange={()=>{setCategory(category===c?"":c);setPage(1);}}/>{c}</label>)}
//           </div>
//           <div className="filter-group"><h4>Location</h4>
//             {locations.map(l=><label className="check-line" key={l}><input type="radio" name="location" checked={location===l} onChange={()=>{setLocation(location===l?"":l);setPage(1);}}/>{l}</label>)}
//           </div>
//           <div className="filter-group"><h4>Price range (₹)</h4>
//             <form onSubmit={applyPrice}>
//               <div className="price-inputs"><input type="number" min="0" placeholder="Min" value={minPrice} onChange={e=>setMinPrice(e.target.value)}/><input type="number" min="0" placeholder="Max" value={maxPrice} onChange={e=>setMaxPrice(e.target.value)}/></div>
//               {filterError&&<p className="error-message">{filterError}</p>}
//               {/* <button className="primary-btn small filter-apply">Apply</button> */}
//             </form>
//           </div>
//           <div className="filter-group"><h4>Rating</h4>
//             {[5,4,3,2,1].map(r=><label className="check-line" key={r}><input type="radio" name="rating" checked={rating===String(r)} onChange={()=>{setRating(rating===String(r)?"":String(r));setPage(1);}}/><span className="stars">{ "★".repeat(r)}<span className="rating-rest">{"☆".repeat(5-r)}</span></span><small>& up</small></label>)}
//           </div>
//           <button className="text-button clear-button" onClick={clearFilters}>Clear all filters</button>
//         </aside>
//         <section className="results">
//           {loading&&<p className="status">Loading hotels...</p>}
//           {error&&<p className="error-message">{error}</p>}
//           {!loading&&!error&&items.length===0&&<div className="empty"><h3>No hotels found</h3><p>Try changing your filters or add a new hotel.</p><Link to="/add" className="primary-btn">Add Hotel</Link></div>}
//           {!loading&&<div className={grid?"hotel-results grid-results":"hotel-results"}>{items.map(h=><HotelCard key={h.id} hotel={h} grid={grid}/>)}</div>}
//           {total>0&&<div className="pagination"><button className="outline-btn small" disabled={page===1} onClick={()=>setPage(page-1)}>Previous</button><span>Page {page} of {pages}</span><button className="outline-btn small" disabled={page>=pages} onClick={()=>setPage(page+1)}>Next</button></div>}
//         </section>
//       </div>
//     </main>
//   </>;
// }


import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import { fetchHotels } from "../features/hotels/hotelSlice";
import HotelCard from "../components/HotelCard";
import { Helmet } from "react-helmet-async";

const PAGE_SIZE = 5;

const categories = [
  "Luxury Hotels",
  "Budget Hotels",
  "Resorts",
  "Beach Hotels",
  "Business Hotels",
  "Family Hotels"
];

const locations = [
  "Chennai",
  "Bangalore",
  "Coimbatore",
  "Ooty",
  "Madurai",
  "Kodaikanal",
  "Pondicherry"
];

export default function Home() {
  const dispatch = useDispatch();
  const [params, setParams] = useSearchParams();

  const { items, total, loading, error } = useSelector(
    (state) => state.hotels
  );

  const [search, setSearch] = useState(
    params.get("search") || ""
  );

  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [rating, setRating] = useState("");
  const [sort, setSort] = useState("latest");
  const [page, setPage] = useState(1);
  const [grid, setGrid] = useState(false);
  const [filterError, setFilterError] = useState("");

  useEffect(() => {
    setSearch(params.get("search") || "");
  }, [params]);

  useEffect(() => {
    dispatch(
      fetchHotels({
        search,
        category,
        location,
        minPrice,
        maxPrice,
        rating,
        sort,
        limit: PAGE_SIZE,
        offset: (page - 1) * PAGE_SIZE
      })
    );
  }, [
    dispatch,
    search,
    category,
    location,
    minPrice,
    maxPrice,
    rating,
    sort,
    page
  ]);

  const clearFilters = () => {
    setCategory("");
    setLocation("");
    setMinPrice("");
    setMaxPrice("");
    setRating("");
    setSearch("");
    setParams({});
    setPage(1);
    setFilterError("");
  };

  const applyPrice = (e) => {
    e.preventDefault();

    if (
      minPrice &&
      maxPrice &&
      Number(minPrice) > Number(maxPrice)
    ) {
      setFilterError(
        "Minimum price cannot exceed maximum price."
      );
      return;
    }

    setFilterError("");
    setPage(1);
  };

  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <>
      <Helmet>
        <title>Nestique Hotels | Find Your Perfect Stay</title>
        <meta
          name="description"
          content="Discover beautiful destinations, explore exceptional hotels, and find your perfect stay with Nestique Hotels."
        />
      </Helmet>

      {/* Attractive Welcome Banner */}
      <section className="category-banner">
        <div className="banner-content">
          <span className="banner-tag">
            WELCOME TO NESTIQUE HOTELS
          </span>

          <h1>
            Every Great Journey Begins With a Perfect Stay.
          </h1>

          <p>
            Discover beautiful destinations, explore exceptional
            hotels, and experience comfort wherever your journey
            takes you.
          </p>

          <a href="#hotels" className="banner-btn">
            Explore Hotels →
          </a>
        </div>
      </section>

      <main className="main-content" id="hotels">

        {/* Listing Toolbar */}
        <div className="listing-toolbar">
          <strong>{total} hotels found</strong>

          <div className="toolbar-right">
            <label>
              Sort by
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value);
                  setPage(1);
                }}
              >
                <option value="latest">Latest</option>
                <option value="price_low">
                  Price: Low to High
                </option>
                <option value="price_high">
                  Price: High to Low
                </option>
                <option value="rating">Best rated</option>
              </select>
            </label>

            <button
              className={!grid ? "view-toggle active" : "view-toggle"}
              onClick={() => setGrid(false)}
              title="List view"
            >
              ☷
            </button>

            <button
              className={grid ? "view-toggle active" : "view-toggle"}
              onClick={() => setGrid(true)}
              title="Grid view"
            >
              ▦
            </button>

            <Link to="/add" className="primary-btn small">
              + Add Hotel
            </Link>
          </div>
        </div>

        <div className="listing-layout">

          {/* Filters Sidebar */}
          <aside className="filters" id="filters">
            <h3>Related items</h3>

            <div className="filter-group">
              <h4>Categories</h4>

              {categories.map((c) => (
                <label className="check-line" key={c}>
                  <input
                    type="radio"
                    name="category"
                    checked={category === c}
                    onChange={() => {
                      setCategory(category === c ? "" : c);
                      setPage(1);
                    }}
                  />
                  {c}
                </label>
              ))}
            </div>

            <div className="filter-group">
              <h4>Location</h4>

              {locations.map((l) => (
                <label className="check-line" key={l}>
                  <input
                    type="radio"
                    name="location"
                    checked={location === l}
                    onChange={() => {
                      setLocation(location === l ? "" : l);
                      setPage(1);
                    }}
                  />
                  {l}
                </label>
              ))}
            </div>

            <div className="filter-group">
              <h4>Price range (₹)</h4>

              <form onSubmit={applyPrice}>
                <div className="price-inputs">
                  <input
                    type="number"
                    min="0"
                    placeholder="Min"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                  />

                  <input
                    type="number"
                    min="0"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                  />
                </div>

                {filterError && (
                  <p className="error-message">
                    {filterError}
                  </p>
                )}
              </form>
            </div>

            <div className="filter-group">
              <h4>Rating</h4>

              {[5, 4, 3, 2, 1].map((r) => (
                <label className="check-line" key={r}>
                  <input
                    type="radio"
                    name="rating"
                    checked={rating === String(r)}
                    onChange={() => {
                      setRating(
                        rating === String(r) ? "" : String(r)
                      );
                      setPage(1);
                    }}
                  />

                  <span className="stars">
                    {"★".repeat(r)}
                    <span className="rating-rest">
                      {"☆".repeat(5 - r)}
                    </span>
                  </span>

                  <small>& up</small>
                </label>
              ))}
            </div>

            <button
              className="text-button clear-button"
              onClick={clearFilters}
            >
              Clear all filters
            </button>
          </aside>

          {/* Hotel Results */}
          <section className="results">

            {loading && (
              <p className="status">Loading hotels...</p>
            )}

            {error && (
              <p className="error-message">{error}</p>
            )}

            {!loading && !error && items.length === 0 && (
              <div className="empty">
                <h3>No hotels found</h3>
                <p>
                  Try changing your filters or add a new hotel.
                </p>

                <Link to="/add" className="primary-btn">
                  Add Hotel
                </Link>
              </div>
            )}

            {!loading && !error && items.length > 0 && (
              <div
                className={
                  grid
                    ? "hotel-results grid-results"
                    : "hotel-results"
                }
              >
                {items.map((h) => (
                  <HotelCard
                    key={h.id}
                    hotel={h}
                    grid={grid}
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {total > 0 && (
              <div className="pagination">
                <button
                  className="outline-btn small"
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
                >
                  Previous
                </button>

                <span>
                  Page {page} of {pages}
                </span>

                <button
                  className="outline-btn small"
                  disabled={page >= pages}
                  onClick={() => setPage(page + 1)}
                >
                  Next
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
    </>
  );
}
