
import React from "react";

function FilterPanel({

    featuredOnly,
    setFeaturedOnly,

    orderBy,
    setOrderBy

}) {

    return null;

}

export default FilterPanel;

/*import React from "react";

function FilterPanel({

    featuredOnly,
    setFeaturedOnly,

    orderBy,
    setOrderBy

}){

    return(

        <div className="filter-panel">

            <h3>Filters</h3>

            <label>

                <input

                    type="checkbox"

                    checked={featuredOnly}

                    onChange={(e)=>setFeaturedOnly(e.target.checked)}

                />

                Featured only

            </label>

            <br/>

            <label>

                Sort By

            </label>

            <select

                value={orderBy}

                onChange={(e)=>setOrderBy(e.target.value)}

            >

                <option value="quality">

                    Best Quality

                </option>

                <option value="priceAsc">

                    Lowest Price

                </option>

                <option value="priceDesc">

                    Highest Price

                </option>

            </select>

        </div>

    );

}

export default FilterPanel;
*/