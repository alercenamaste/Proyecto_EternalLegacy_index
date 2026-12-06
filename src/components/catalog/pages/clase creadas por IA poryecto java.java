/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.eternal.api.resources;

public class CatalogProductRequest {

    private String language;
    private Integer categoryId;
    private String search;
    private String orderBy;
    private Boolean featuredOnly;

    public String getLanguage() {
        return language;
    }

    public void setLanguage(String language) {
        this.language = language;
    }

    public Integer getCategoryId() {
        return categoryId;
    }

    public void setCategoryId(Integer categoryId) {
        this.categoryId = categoryId;
    }

    public String getSearch() {
        return search;
    }

    public void setSearch(String search) {
        this.search = search;
    }

    public String getOrderBy() {
        return orderBy;
    }

    public void setOrderBy(String orderBy) {
        this.orderBy = orderBy;
    }

    public Boolean getFeaturedOnly() {
        return featuredOnly;
    }

    public void setFeaturedOnly(Boolean featuredOnly) {
        this.featuredOnly = featuredOnly;
    }

}
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.eternal.api.resources;

/**
 *
 * @author mauricio.olguin
 */


public class CatalogProductDetailRequest {

    private Integer productId;

    private String language;

    public Integer getProductId() {
        return productId;
    }

    public void setProductId(Integer productId) {
        this.productId = productId;
    }

    public String getLanguage() {
        return language;
    }

    public void setLanguage(String language) {
        this.language = language;
    }

}
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.eternal.api.resources;

public class CatalogProductDTO {

    private Integer id;

    private String code;

    private String name;

    private String shortDescription;

    private Double price;

    private String currency;

    private Integer stock;

    private Integer quality;

    private String image;

    private Boolean featured;

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getShortDescription() {
        return shortDescription;
    }

    public void setShortDescription(String shortDescription) {
        this.shortDescription = shortDescription;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public String getCurrency() {
        return currency;
    }

    public void setCurrency(String currency) {
        this.currency = currency;
    }

    public Integer getStock() {
        return stock;
    }

    public void setStock(Integer stock) {
        this.stock = stock;
    }

    public Integer getQuality() {
        return quality;
    }

    public void setQuality(Integer quality) {
        this.quality = quality;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public Boolean getFeatured() {
        return featured;
    }

    public void setFeatured(Boolean featured) {
        this.featured = featured;
    }

}
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.eternal.api.resources;

public class CatalogProductDTO {

    private Integer id;

    private String code;

    private String name;

    private String shortDescription;

    private Double price;

    private String currency;

    private Integer stock;

    private Integer quality;

    private String image;

    private Boolean featured;

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getShortDescription() {
        return shortDescription;
    }

    public void setShortDescription(String shortDescription) {
        this.shortDescription = shortDescription;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public String getCurrency() {
        return currency;
    }

    public void setCurrency(String currency) {
        this.currency = currency;
    }

    public Integer getStock() {
        return stock;
    }

    public void setStock(Integer stock) {
        this.stock = stock;
    }

    public Integer getQuality() {
        return quality;
    }

    public void setQuality(Integer quality) {
        this.quality = quality;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public Boolean getFeatured() {
        return featured;
    }

    public void setFeatured(Boolean featured) {
        this.featured = featured;
    }

}

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.eternal.api.resources;

/**
 *
 * @author mauricio.olguin
 */

public class CatalogImageDTO {

    private Integer id;

    private String imageUrl;

    private Integer order;

    private Boolean cover;

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public Integer getOrder() {
        return order;
    }

    public void setOrder(Integer order) {
        this.order = order;
    }

    public Boolean getCover() {
        return cover;
    }

    public void setCover(Boolean cover) {
        this.cover = cover;
    }

}
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.eternal.api.resources;

/**
 *
 * @author mauricio.olguin
 */

import java.util.ArrayList;
import java.util.List;

public class CatalogHomeResponse {

    private List<CatalogProductDTO> featuredProducts = new ArrayList<>();

    private List<CatalogProductDTO> bestProducts = new ArrayList<>();

    private List<CatalogCategoryDTO> categories = new ArrayList<>();

    private List<CatalogLanguageDTO> languages = new ArrayList<>();

    public List<CatalogProductDTO> getFeaturedProducts() {
        return featuredProducts;
    }

    public void setFeaturedProducts(List<CatalogProductDTO> featuredProducts) {
        this.featuredProducts = featuredProducts;
    }

    public List<CatalogProductDTO> getBestProducts() {
        return bestProducts;
    }

    public void setBestProducts(List<CatalogProductDTO> bestProducts) {
        this.bestProducts = bestProducts;
    }

    public List<CatalogCategoryDTO> getCategories() {
        return categories;
    }

    public void setCategories(List<CatalogCategoryDTO> categories) {
        this.categories = categories;
    }

    public List<CatalogLanguageDTO> getLanguages() {
        return languages;
    }

    public void setLanguages(List<CatalogLanguageDTO> languages) {
        this.languages = languages;
    }

}
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.eternal.api.resources;

/**
 *
 * @author mauricio.olguin
 */


public class CatalogFeaturedRequest {

    private String language;

    public String getLanguage() {
        return language;
    }

    public void setLanguage(String language) {
        this.language = language;
    }

}
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.eternal.api.resources;

/**
 *
 * @author mauricio.olguin
 */

public class CatalogFeaturedDTO {

    private Integer id;
    private String code;
    private String productName;
    private String shortDescription;
    private Double price;
    private String currency;
    private Integer quality;
    private String imageUrl;

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public String getShortDescription() {
        return shortDescription;
    }

    public void setShortDescription(String shortDescription) {
        this.shortDescription = shortDescription;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public String getCurrency() {
        return currency;
    }

    public void setCurrency(String currency) {
        this.currency = currency;
    }

    public Integer getQuality() {
        return quality;
    }

    public void setQuality(Integer quality) {
        this.quality = quality;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

}

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.eternal.api.resources;

/**
 *
 * @author mauricio.olguin
 */


public class CatalogCreateProductRequest {

    private String code;

    private Integer categoryId;

    private String sku;

    private Double price;

    private String currency;

    private Integer stock;

    private Integer quality;

    private Boolean featured;

    private Boolean active;

    // Traducciones
    private String productNameEs;
    private String shortDescriptionEs;
    private String longDescriptionEs;

    private String productNameEn;
    private String shortDescriptionEn;
    private String longDescriptionEn;

    private String productNameRu;
    private String shortDescriptionRu;
    private String longDescriptionRu;

    private String productNameAr;
    private String shortDescriptionAr;
    private String longDescriptionAr;

    // ===== Getters y Setters =====

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }

    public Integer getCategoryId() { return categoryId; }
    public void setCategoryId(Integer categoryId) { this.categoryId = categoryId; }

    public String getSku() { return sku; }
    public void setSku(String sku) { this.sku = sku; }

    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }

    public String getCurrency() { return currency; }
    public void setCurrency(String currency) { this.currency = currency; }

    public Integer getStock() { return stock; }
    public void setStock(Integer stock) { this.stock = stock; }

    public Integer getQuality() { return quality; }
    public void setQuality(Integer quality) { this.quality = quality; }

    public Boolean getFeatured() { return featured; }
    public void setFeatured(Boolean featured) { this.featured = featured; }

    public Boolean getActive() { return active; }
    public void setActive(Boolean active) { this.active = active; }

    public String getProductNameEs() { return productNameEs; }
    public void setProductNameEs(String productNameEs) { this.productNameEs = productNameEs; }

    public String getShortDescriptionEs() { return shortDescriptionEs; }
    public void setShortDescriptionEs(String shortDescriptionEs) { this.shortDescriptionEs = shortDescriptionEs; }

    public String getLongDescriptionEs() { return longDescriptionEs; }
    public void setLongDescriptionEs(String longDescriptionEs) { this.longDescriptionEs = longDescriptionEs; }

    public String getProductNameEn() { return productNameEn; }
    public void setProductNameEn(String productNameEn) { this.productNameEn = productNameEn; }

    public String getShortDescriptionEn() { return shortDescriptionEn; }
    public void setShortDescriptionEn(String shortDescriptionEn) { this.shortDescriptionEn = shortDescriptionEn; }

    public String getLongDescriptionEn() { return longDescriptionEn; }
    public void setLongDescriptionEn(String longDescriptionEn) { this.longDescriptionEn = longDescriptionEn; }

    public String getProductNameRu() { return productNameRu; }
    public void setProductNameRu(String productNameRu) { this.productNameRu = productNameRu; }

    public String getShortDescriptionRu() { return shortDescriptionRu; }
    public void setShortDescriptionRu(String shortDescriptionRu) { this.shortDescriptionRu = shortDescriptionRu; }

    public String getLongDescriptionRu() { return longDescriptionRu; }
    public void setLongDescriptionRu(String longDescriptionRu) { this.longDescriptionRu = longDescriptionRu; }

    public String getProductNameAr() { return productNameAr; }
    public void setProductNameAr(String productNameAr) { this.productNameAr = productNameAr; }

    public String getShortDescriptionAr() { return shortDescriptionAr; }
    public void setShortDescriptionAr(String shortDescriptionAr) { this.shortDescriptionAr = shortDescriptionAr; }

    public String getLongDescriptionAr() { return longDescriptionAr; }
    public void setLongDescriptionAr(String longDescriptionAr) { this.longDescriptionAr = longDescriptionAr; }
}

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.eternal.api.resources;

/**
 *
 * @author mauricio.olguin
 */

public class CatalogCategoryDTO {

    private Integer id;

    private String code;

    private String icon;

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getIcon() {
        return icon;
    }

    public void setIcon(String icon) {
        this.icon = icon;
    }

}

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.eternal.api.resources;

/**
 *
 * @author mauricio.olguin
 */
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;

import javax.ws.rs.POST;
import javax.ws.rs.Path;
import javax.ws.rs.Consumes;
import javax.ws.rs.Produces;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;

@Path("/")
public class AdminCatalogController {

    @POST
    @Path("/catalogProducts")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getProducts(CatalogProductRequest request) {

        String language = request.getLanguage();

        if (language == null || language.trim().isEmpty()) {
            language = "en";
        }

        ArrayList<CatalogProductDTO> productos = new ArrayList<>();

        String sql
                = "SELECT "
                + "p.id,"
                + "p.code,"
                + "p.price,"
                + "p.currency,"
                + "p.stock,"
                + "p.quality,"
                + "p.featured,"
                + "t.product_name,"
                + "t.short_description,"
                + "i.image_url "
                + "FROM catalog_product p "
                + "INNER JOIN catalog_translation t ON p.id=t.product_id "
                + "INNER JOIN catalog_image i ON p.id=i.product_id "
                + "WHERE "
                + "p.active=true "
                + "AND i.cover=true "
                + "AND i.active=true "
                + "AND t.language_code=? "
                + "ORDER BY "
                + "p.featured DESC,"
                + "p.quality DESC,"
                + "p.price ASC";

        try (
                Connection connection = DatabaseConnection.getConnection();
                PreparedStatement statement = connection.prepareStatement(sql);) {

            statement.setString(1, language);

            ResultSet rs = statement.executeQuery();

            while (rs.next()) {

                CatalogProductDTO dto = new CatalogProductDTO();

                dto.setId(rs.getInt("id"));
                dto.setCode(rs.getString("code"));
                dto.setName(rs.getString("product_name"));
                dto.setShortDescription(rs.getString("short_description"));
                dto.setPrice(rs.getDouble("price"));
                dto.setCurrency(rs.getString("currency"));
                dto.setStock(rs.getInt("stock"));
                dto.setQuality(rs.getInt("quality"));
                dto.setImage(rs.getString("image_url"));
                dto.setFeatured(rs.getBoolean("featured"));

                productos.add(dto);

            }

            return Response.ok(productos)
                    .header("Access-Control-Allow-Origin", "*")
                    .header("Access-Control-Allow-Credentials", "true")
                    .header("Access-Control-Allow-Headers", "origin, content-type, accept, authorization")
                    .header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS, HEAD")
                    .build();

        } catch (SQLException ex) {

            ex.printStackTrace();

            return Response.status(Response.Status.INTERNAL_SERVER_ERROR)
                    .entity("{\"error\":\"" + ex.getMessage() + "\"}")
                    .build();

        }

    }

    @POST
    @Path("/catalogFeatured")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getFeaturedProducts(CatalogFeaturedRequest request) {

        String language = request.getLanguage();

        if (language == null || language.trim().isEmpty()) {
            language = "en";
        }

        ArrayList<CatalogFeaturedDTO> productos = new ArrayList<>();

        String sql
                = "SELECT "
                + "p.id,"
                + "p.code,"
                + "p.price,"
                + "p.currency,"
                + "t.product_name,"
                + "t.short_description,"
                + "i.image_url "
                + "FROM catalog_product p "
                + "INNER JOIN catalog_translation t "
                + "ON p.id=t.product_id "
                + "INNER JOIN catalog_image i "
                + "ON p.id=i.product_id "
                + "WHERE "
                + "p.featured=true "
                + "AND p.active=true "
                + "AND i.cover=true "
                + "AND i.active=true "
                + "AND t.language_code=? "
                + "ORDER BY "
                + "p.quality DESC,"
                + "p.price ASC "
                + "LIMIT 6";

        try (
                Connection connection = DatabaseConnection.getConnection();
                PreparedStatement stmt = connection.prepareStatement(sql);) {

            stmt.setString(1, language);

            ResultSet rs = stmt.executeQuery();

            while (rs.next()) {

                CatalogFeaturedDTO dto = new CatalogFeaturedDTO();

                dto.setId(rs.getInt("id"));
                dto.setCode(rs.getString("code"));
                dto.setProductName(rs.getString("product_name"));
                dto.setShortDescription(rs.getString("short_description"));
                dto.setImage(rs.getString("image_url"));
                dto.setPrice(rs.getDouble("price"));
                dto.setCurrency(rs.getString("currency"));

                productos.add(dto);

            }

            CatalogHomeResponse response = new CatalogHomeResponse();

            response.setFeatured(productos);

            return Response.ok(response)
                    .header("Access-Control-Allow-Origin", "*")
                    .header("Access-Control-Allow-Credentials", "true")
                    .header("Access-Control-Allow-Headers", "origin, content-type, accept, authorization")
                    .header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS, HEAD")
                    .build();

        } catch (Exception ex) {

            ex.printStackTrace();

            return Response.status(Response.Status.INTERNAL_SERVER_ERROR)
                    .entity("{\"error\":\"" + ex.getMessage() + "\"}")
                    .build();

        }

    }

    @POST
    @Path("/catalogProductDetail")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getProductDetail(CatalogProductDetailRequest request) {

        if (request.getProductId() == null) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\":\"productId is required\"}")
                    .build();
        }

        String language = request.getLanguage();

        if (language == null || language.trim().isEmpty()) {
            language = "en";
        }

        CatalogProductDetailDTO product = new CatalogProductDetailDTO();

        try (Connection connection = DatabaseConnection.getConnection()) {

            //----------------------------------------------------
            // DATOS DEL PRODUCTO
            //----------------------------------------------------
            String sqlProduct
                    = "SELECT "
                    + "p.id,"
                    + "p.code,"
                    + "p.price,"
                    + "p.currency,"
                    + "p.stock,"
                    + "p.quality,"
                    + "p.featured,"
                    + "t.product_name,"
                    + "t.short_description,"
                    + "t.long_description "
                    + "FROM catalog_product p "
                    + "INNER JOIN catalog_translation t ON p.id=t.product_id "
                    + "WHERE p.id=? "
                    + "AND t.language_code=?";

            try (PreparedStatement stmt = connection.prepareStatement(sqlProduct)) {

                stmt.setInt(1, request.getProductId());
                stmt.setString(2, language);

                ResultSet rs = stmt.executeQuery();

                if (!rs.next()) {

                    return Response.status(Response.Status.NOT_FOUND)
                            .entity("{\"error\":\"Product not found\"}")
                            .build();

                }

                product.setId(rs.getInt("id"));
                product.setCode(rs.getString("code"));
                product.setProductName(rs.getString("product_name"));
                product.setShortDescription(rs.getString("short_description"));
                product.setLongDescription(rs.getString("long_description"));
                product.setPrice(rs.getDouble("price"));
                product.setCurrency(rs.getString("currency"));
                product.setStock(rs.getInt("stock"));
                product.setQuality(rs.getInt("quality"));
                product.setFeatured(rs.getBoolean("featured"));

            }

            //----------------------------------------------------
            // IMÁGENES
            //----------------------------------------------------
            String sqlImages
                    = "SELECT "
                    + "id,"
                    + "image_url,"
                    + "image_order,"
                    + "cover "
                    + "FROM catalog_image "
                    + "WHERE product_id=? "
                    + "AND active=true "
                    + "ORDER BY image_order";

            try (PreparedStatement stmt = connection.prepareStatement(sqlImages)) {

                stmt.setInt(1, request.getProductId());

                ResultSet rs = stmt.executeQuery();

                while (rs.next()) {

                    CatalogImageDTO image = new CatalogImageDTO();

                    image.setId(rs.getInt("id"));
                    image.setImageUrl(rs.getString("image_url"));
                    image.setOrder(rs.getInt("image_order"));
                    image.setCover(rs.getBoolean("cover"));

                    product.getImages().add(image);

                }

            }

            return Response.ok(product)
                    .header("Access-Control-Allow-Origin", "*")
                    .header("Access-Control-Allow-Credentials", "true")
                    .header("Access-Control-Allow-Headers", "origin, content-type, accept, authorization")
                    .header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS, HEAD")
                    .build();

        } catch (Exception ex) {

            ex.printStackTrace();

            return Response.status(Response.Status.INTERNAL_SERVER_ERROR)
                    .entity("{\"error\":\"" + ex.getMessage() + "\"}")
                    .build();

        }

    }

    @POST
    @Path("/catalogFeatured")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getFeaturedProducts(CatalogFeaturedRequest request) {

        String language = request.getLanguage();

        if (language == null || language.trim().isEmpty()) {
            language = "en";
        }

        ArrayList<CatalogFeaturedDTO> list = new ArrayList<>();

        String sql
                = "SELECT "
                + "p.id,"
                + "p.code,"
                + "p.price,"
                + "p.currency,"
                + "p.quality,"
                + "t.product_name,"
                + "t.short_description,"
                + "i.image_url "
                + "FROM catalog_product p "
                + "INNER JOIN catalog_translation t ON p.id=t.product_id "
                + "LEFT JOIN catalog_image i ON p.id=i.product_id "
                + "AND i.cover=true "
                + "AND i.active=true "
                + "WHERE p.active=true "
                + "AND p.featured=true "
                + "AND t.language_code=? "
                + "ORDER BY p.quality DESC,p.price ASC "
                + "LIMIT 10";

        try (
                Connection connection = DatabaseConnection.getConnection();
                PreparedStatement ps = connection.prepareStatement(sql);) {

            ps.setString(1, language);

            ResultSet rs = ps.executeQuery();

            while (rs.next()) {

                CatalogFeaturedDTO dto = new CatalogFeaturedDTO();

                dto.setId(rs.getInt("id"));
                dto.setCode(rs.getString("code"));
                dto.setProductName(rs.getString("product_name"));
                dto.setShortDescription(rs.getString("short_description"));
                dto.setPrice(rs.getDouble("price"));
                dto.setCurrency(rs.getString("currency"));
                dto.setQuality(rs.getInt("quality"));
                dto.setImageUrl(rs.getString("image_url"));

                list.add(dto);

            }

            return Response.ok(list)
                    .header("Access-Control-Allow-Origin", "*")
                    .header("Access-Control-Allow-Headers", "origin, content-type, accept, authorization")
                    .header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS")
                    .build();

        } catch (Exception ex) {

            ex.printStackTrace();

            return Response.serverError()
                    .entity(ex.getMessage())
                    .build();

        }

    }

    @POST
    @Path("/catalogCategories")
    @Produces(MediaType.APPLICATION_JSON)
    public Response getCategories() {

        ArrayList<CatalogCategoryDTO> categorias = new ArrayList<>();

        String sql
                = "SELECT id,code,icon "
                + "FROM catalog_category "
                + "WHERE active=true "
                + "ORDER BY code";

        try (
                Connection connection = DatabaseConnection.getConnection();
                PreparedStatement ps = connection.prepareStatement(sql);) {

            ResultSet rs = ps.executeQuery();

            while (rs.next()) {

                CatalogCategoryDTO dto = new CatalogCategoryDTO();

                dto.setId(rs.getInt("id"));
                dto.setCode(rs.getString("code"));
                dto.setIcon(rs.getString("icon"));

                categorias.add(dto);

            }

            return Response.ok(categorias)
                    .header("Access-Control-Allow-Origin", "*")
                    .header("Access-Control-Allow-Headers", "origin, content-type, accept, authorization")
                    .header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS")
                    .build();

        } catch (Exception ex) {

            ex.printStackTrace();

            return Response.serverError()
                    .entity(ex.getMessage())
                    .build();

        }

    }

}//principañ 
