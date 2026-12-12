import {
    queryParams,
    type RouteQueryOptions,
    type RouteDefinition,
    type RouteFormDefinition,
    applyUrlDefaults,
} from './../../wayfinder';
/**
 * @see \App\Http\Controllers\OwnerTransactionController::create
 * @see app/Http/Controllers/OwnerTransactionController.php:24
 * @route '/b/{business}/owner-money/create'
 */
export const create = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
});

create.definition = {
    methods: ['get', 'head'],
    url: '/b/{business}/owner-money/create',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\OwnerTransactionController::create
 * @see app/Http/Controllers/OwnerTransactionController.php:24
 * @route '/b/{business}/owner-money/create'
 */
create.url = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { business: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { business: args.id };
    }

    if (Array.isArray(args)) {
        args = {
            business: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
    };

    return (
        create.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\OwnerTransactionController::create
 * @see app/Http/Controllers/OwnerTransactionController.php:24
 * @route '/b/{business}/owner-money/create'
 */
create.get = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\OwnerTransactionController::create
 * @see app/Http/Controllers/OwnerTransactionController.php:24
 * @route '/b/{business}/owner-money/create'
 */
create.head = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: create.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\OwnerTransactionController::create
 * @see app/Http/Controllers/OwnerTransactionController.php:24
 * @route '/b/{business}/owner-money/create'
 */
const createForm = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: create.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\OwnerTransactionController::create
 * @see app/Http/Controllers/OwnerTransactionController.php:24
 * @route '/b/{business}/owner-money/create'
 */
createForm.get = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: create.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\OwnerTransactionController::create
 * @see app/Http/Controllers/OwnerTransactionController.php:24
 * @route '/b/{business}/owner-money/create'
 */
createForm.head = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: create.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        },
    }),
    method: 'get',
});

create.form = createForm;

/**
 * @see \App\Http\Controllers\OwnerTransactionController::store
 * @see app/Http/Controllers/OwnerTransactionController.php:34
 * @route '/b/{business}/owner-money'
 */
export const store = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
});

store.definition = {
    methods: ['post'],
    url: '/b/{business}/owner-money',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\OwnerTransactionController::store
 * @see app/Http/Controllers/OwnerTransactionController.php:34
 * @route '/b/{business}/owner-money'
 */
store.url = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { business: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { business: args.id };
    }

    if (Array.isArray(args)) {
        args = {
            business: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
    };

    return (
        store.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\OwnerTransactionController::store
 * @see app/Http/Controllers/OwnerTransactionController.php:34
 * @route '/b/{business}/owner-money'
 */
store.post = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\OwnerTransactionController::store
 * @see app/Http/Controllers/OwnerTransactionController.php:34
 * @route '/b/{business}/owner-money'
 */
const storeForm = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\OwnerTransactionController::store
 * @see app/Http/Controllers/OwnerTransactionController.php:34
 * @route '/b/{business}/owner-money'
 */
storeForm.post = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
});

store.form = storeForm;

/**
 * @see \App\Http\Controllers\OwnerTransactionController::voidMethod
 * @see app/Http/Controllers/OwnerTransactionController.php:50
 * @route '/b/{business}/owner-money/{ownerTransaction}/void'
 */
export const voidMethod = (
    args:
        | {
              business: number | { id: number };
              ownerTransaction: number | { id: number };
          }
        | [
              business: number | { id: number },
              ownerTransaction: number | { id: number },
          ],
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: voidMethod.url(args, options),
    method: 'post',
});

voidMethod.definition = {
    methods: ['post'],
    url: '/b/{business}/owner-money/{ownerTransaction}/void',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\OwnerTransactionController::voidMethod
 * @see app/Http/Controllers/OwnerTransactionController.php:50
 * @route '/b/{business}/owner-money/{ownerTransaction}/void'
 */
voidMethod.url = (
    args:
        | {
              business: number | { id: number };
              ownerTransaction: number | { id: number };
          }
        | [
              business: number | { id: number },
              ownerTransaction: number | { id: number },
          ],
    options?: RouteQueryOptions,
) => {
    if (Array.isArray(args)) {
        args = {
            business: args[0],
            ownerTransaction: args[1],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
        ownerTransaction:
            typeof args.ownerTransaction === 'object'
                ? args.ownerTransaction.id
                : args.ownerTransaction,
    };

    return (
        voidMethod.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace(
                '{ownerTransaction}',
                parsedArgs.ownerTransaction.toString(),
            )
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\OwnerTransactionController::voidMethod
 * @see app/Http/Controllers/OwnerTransactionController.php:50
 * @route '/b/{business}/owner-money/{ownerTransaction}/void'
 */
voidMethod.post = (
    args:
        | {
              business: number | { id: number };
              ownerTransaction: number | { id: number };
          }
        | [
              business: number | { id: number },
              ownerTransaction: number | { id: number },
          ],
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: voidMethod.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\OwnerTransactionController::voidMethod
 * @see app/Http/Controllers/OwnerTransactionController.php:50
 * @route '/b/{business}/owner-money/{ownerTransaction}/void'
 */
const voidMethodForm = (
    args:
        | {
              business: number | { id: number };
              ownerTransaction: number | { id: number };
          }
        | [
              business: number | { id: number },
              ownerTransaction: number | { id: number },
          ],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: voidMethod.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\OwnerTransactionController::voidMethod
 * @see app/Http/Controllers/OwnerTransactionController.php:50
 * @route '/b/{business}/owner-money/{ownerTransaction}/void'
 */
voidMethodForm.post = (
    args:
        | {
              business: number | { id: number };
              ownerTransaction: number | { id: number };
          }
        | [
              business: number | { id: number },
              ownerTransaction: number | { id: number },
          ],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: voidMethod.url(args, options),
    method: 'post',
});

voidMethod.form = voidMethodForm;

const ownerMoney = {
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    void: Object.assign(voidMethod, voidMethod),
};

export default ownerMoney;
