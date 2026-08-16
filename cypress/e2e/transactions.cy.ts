const getByCy = (selector: string) => {
    return cy.get(`[data-cy="${selector}"]`)
}

const getRows = () => {
    return getByCy('transaction-list').find('tbody tr')
}

const waitForTransactionsPage = () => {
    getByCy('transaction-list')
        .should('be.visible')

    getRows()
        .should('have.length', 20)
}

const expectQueryParam = (
    key: string,
    value: string | null
) => {
    return cy.location('search', {
        timeout: 5000,
    }).should((search) => {
        const params = new URLSearchParams(search)

        expect(params.get(key)).to.eq(value)
    })
}

describe('Financial Transactions', () => {
    it('navigates from home to transactions page', () => {
        cy.visit('/')

        cy.title().should(
            'eq',
            'Nuxt - مدیریت مالی شخصی'
        )

        cy.contains(
            'a',
            'مشاهده تراکنش‌ها'
        ).click()

        cy.location('pathname').should(
            'eq',
            '/transactions'
        )

        cy.title().should(
            'eq',
            'Nuxt - لیست تراکنش‌ها'
        )

        waitForTransactionsPage()
    })

    it('displays transactions and summary', () => {
        cy.visit('/transactions')

        waitForTransactionsPage()

        getByCy('summary-income')
            .should('be.visible')

        getByCy('summary-expense')
            .should('be.visible')

        getByCy('summary-balance')
            .should('be.visible')
    })

    it('filters transactions by type and stores the filter in URL', () => {
        cy.visit('/transactions')

        waitForTransactionsPage()

        getByCy('filter-expense')
            .click()

        expectQueryParam(
            'type',
            'expense'
        )

        getRows()
            .its('length')
            .should('be.gt', 0)
            .and('be.lt', 20)

        getRows()
            .each(($row) => {
                cy.wrap($row)
                    .find('td')
                    .eq(1)
                    .should(
                        'contain.text',
                        'هزینه'
                    )
            })

        getByCy('filter-income')
            .click()

        expectQueryParam(
            'type',
            'income'
        )

        getRows()
            .its('length')
            .should('be.gt', 0)
            .and('be.lt', 20)

        getRows()
            .each(($row) => {
                cy.wrap($row)
                    .find('td')
                    .eq(1)
                    .should(
                        'contain.text',
                        'درآمد'
                    )
            })

        getByCy('filter-all')
            .click()

        expectQueryParam(
            'type',
            null
        )

        getRows()
            .should('have.length', 20)
    })

    it('searches descriptions with debounce and keeps search after refresh', () => {
        cy.visit('/transactions')

        waitForTransactionsPage()

        getByCy('transaction-search')
            .type('test-search')
            .should(
                'have.value',
                'test-search'
            )

        expectQueryParam(
            'search',
            'test-search'
        )

        getByCy('empty-state')
            .should('be.visible')
            .and(
                'contain.text',
                'تراکنشی پیدا نشد.'
            )

        cy.reload()

        getByCy('transaction-search')
            .should(
                'have.value',
                'test-search'
            )

        expectQueryParam(
            'search',
            'test-search'
        )

        getByCy('empty-state')
            .should('be.visible')
            .and(
                'contain.text',
                'تراکنشی پیدا نشد.'
            )
    })

    it('combines search and type filter and displays empty state', () => {
        const params = new URLSearchParams({
            type: 'expense',
            search: 'خرید',
        })

        cy.visit(
            `/transactions?${params.toString()}`
        )

        getByCy('transaction-list')
            .should('be.visible')

        getByCy('transaction-search')
            .should(
                'have.value',
                'خرید'
            )

        expectQueryParam(
            'type',
            'expense'
        )

        expectQueryParam(
            'search',
            'خرید'
        )

        getRows()
            .its('length')
            .should('be.gt', 0)

        getRows()
            .each(($row) => {
                cy.wrap($row)
                    .should(
                        'contain.text',
                        'خرید'
                    )

                cy.wrap($row)
                    .find('td')
                    .eq(1)
                    .should(
                        'contain.text',
                        'هزینه'
                    )
            })

        getByCy('transaction-search')
            .clear()
            .type('تراکنش وجود ندارد')

        expectQueryParam(
            'search',
            'تراکنش وجود ندارد'
        )

        getByCy('empty-state')
            .should('be.visible')
            .and(
                'contain.text',
                'تراکنشی پیدا نشد.'
            )
    })

    it('validates required transaction fields and minimum amount', () => {
        cy.visit('/transactions')

        waitForTransactionsPage()

        getByCy('create-transaction')
            .click()

        getByCy('transaction-form')
            .should('be.visible')

        getByCy('transaction-amount')
            .should(
                'have.attr',
                'min',
                '1000'
            )

        getByCy('submit-transaction')
            .click()

        getByCy('error-amount')
            .should(
                'contain.text',
                'مبلغ را وارد کنید.'
            )

        getByCy('error-category')
            .should(
                'contain.text',
                'دسته‌بندی را انتخاب کنید.'
            )

        getByCy('error-description')
            .should(
                'contain.text',
                'توضیحات را وارد کنید.'
            )

        getByCy('transaction-amount')
            .type('0')

        getByCy('submit-transaction')
            .click()

        getByCy('error-amount')
            .should(
                'contain.text',
                'مبلغ باید حداقل ۱,۰۰۰ تومان باشد.'
            )

        getByCy('transaction-amount')
            .clear()
            .type('999')

        getByCy('submit-transaction')
            .click()

        getByCy('error-amount')
            .should(
                'contain.text',
                'مبلغ باید حداقل ۱,۰۰۰ تومان باشد.'
            )

        getByCy('transaction-amount')
            .clear()
            .type('1000')

        getByCy('submit-transaction')
            .click()

        getByCy('error-amount')
            .should('not.exist')

        getByCy('transaction-form')
            .should('be.visible')
    })

    it('creates an income transaction and updates the summary immediately', () => {
        cy.visit('/transactions')

        waitForTransactionsPage()

        getByCy('summary-income')
            .invoke('text')
            .then((incomeBefore) => {
                getByCy('summary-balance')
                    .invoke('text')
                    .then((balanceBefore) => {
                        getByCy('create-transaction')
                            .click()

                        getByCy('transaction-form')
                            .should('be.visible')

                        getByCy('transaction-amount')
                            .type('1250000')

                        getByCy('transaction-type')
                            .select('income')

                        getByCy('transaction-category')
                            .select('فریلنس')

                        getByCy('transaction-description')
                            .type('درآمد تست Cypress')

                        getByCy('submit-transaction')
                            .click()

                        getByCy('transaction-form')
                            .should('not.exist')

                        getRows()
                            .should('have.length', 21)

                        getRows()
                            .first()
                            .should(
                                'contain.text',
                                'درآمد تست Cypress'
                            )
                            .and(
                                'contain.text',
                                'فریلنس'
                            )
                            .and(
                                'contain.text',
                                'درآمد'
                            )

                        getByCy('summary-income')
                            .invoke('text')
                            .should(
                                'not.eq',
                                incomeBefore
                            )

                        getByCy('summary-balance')
                            .invoke('text')
                            .should(
                                'not.eq',
                                balanceBefore
                            )

                        cy.contains(
                            'تراکنش با موفقیت ثبت شد.'
                        ).should('be.visible')
                    })
            })
    })

    it('creates an expense transaction and updates the summary immediately', () => {
        cy.visit('/transactions')

        waitForTransactionsPage()

        getByCy('summary-expense')
            .invoke('text')
            .then((expenseBefore) => {
                getByCy('summary-balance')
                    .invoke('text')
                    .then((balanceBefore) => {
                        getByCy('create-transaction')
                            .click()

                        getByCy('transaction-form')
                            .should('be.visible')

                        getByCy('transaction-amount')
                            .type('750000')

                        getByCy('transaction-type')
                            .select('expense')

                        getByCy('transaction-category')
                            .select('خرید')

                        getByCy('transaction-description')
                            .type('هزینه تست Cypress')

                        getByCy('submit-transaction')
                            .click()

                        getByCy('transaction-form')
                            .should('not.exist')

                        getRows()
                            .should('have.length', 21)

                        getRows()
                            .first()
                            .should(
                                'contain.text',
                                'هزینه تست Cypress'
                            )
                            .and(
                                'contain.text',
                                'خرید'
                            )
                            .and(
                                'contain.text',
                                'هزینه'
                            )

                        getByCy('summary-expense')
                            .invoke('text')
                            .should(
                                'not.eq',
                                expenseBefore
                            )

                        getByCy('summary-balance')
                            .invoke('text')
                            .should(
                                'not.eq',
                                balanceBefore
                            )

                        cy.contains(
                            'تراکنش با موفقیت ثبت شد.'
                        ).should('be.visible')
                    })
            })
    })

    it('keeps the page responsive on mobile', () => {
        cy.viewport(375, 667)

        cy.visit('/transactions')

        waitForTransactionsPage()

        getByCy('create-transaction')
            .should('be.visible')

        getByCy('transaction-search')
            .should('be.visible')

        getByCy('filter-all')
            .should('be.visible')

        getByCy('filter-income')
            .should('be.visible')

        getByCy('filter-expense')
            .should('be.visible')

        getByCy('transaction-list')
            .should('be.visible')

        cy.document().then((document) => {
            expect(
                document.documentElement.scrollWidth
            ).to.be.lte(
                document.documentElement.clientWidth
            )
        })
    })
})