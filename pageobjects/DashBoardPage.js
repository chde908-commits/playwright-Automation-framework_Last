class DashBoardPage {
   
    constructor(page) {

        this.page = page;
        this.searchProductInput = page.getByPlaceholder('search');
        this.homePageButton = page.getByRole('button', { name: 'HOME' })
        this.ordersPageButton = page.getByRole('button', { name: 'ORDERS' })
        this.cartPageButton = page.getByText('Cart', { exact: true })
        this.signOutButton = page.getByRole('button', { name: 'Sign Out' })
        this.productCard = page.locator(".card-body");
        this.productAddedToCartAlert=page.getByRole('alert', { name: 'Product Added To Cart' })

    }

    async addProductToCart(productName) {
        const product = this.productCard.filter({
            hasText: productName 
        })

        await product.getByRole("button", { name: "Add To Cart" }).click();
        return productName;

    }
}
module.exports={DashBoardPage};