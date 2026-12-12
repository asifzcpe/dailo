import {
    queryParams,
    type RouteQueryOptions,
    type RouteDefinition,
    type RouteFormDefinition,
    applyUrlDefaults,
} from './../../../../wayfinder';
/**
 * @see \App\Http\Controllers\TransactionController::__invoke
 * @see app/Http/Controllers/TransactionController.php:13
 * @route '/b/{business}/transactions'
 */
const TransactionController = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: TransactionController.url(args, options),
    method: 'get',
});

TransactionController.definition = {
    methods: ['get', 'head'],
    url: '/b/{business}/transactions',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\TransactionController::__invoke
 * @see app/Http/Controllers/TransactionController.php:13
 * @route '/b/{business}/transactions'
 */
TransactionController.url = (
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
        TransactionController.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\TransactionController::__invoke
 * @see app/Http/Controllers/TransactionController.php:13
 * @route '/b/{business}/transactions'
 */
TransactionController.get = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: TransactionController.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\TransactionController::__invoke
 * @see app/Http/Controllers/TransactionController.php:13
 * @route '/b/{business}/transactions'
 */
TransactionController.head = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: TransactionController.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\TransactionController::__invoke
 * @see app/Http/Controllers/TransactionController.php:13
 * @route '/b/{business}/transactions'
 */
const TransactionControllerForm = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: TransactionController.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\TransactionController::__invoke
 * @see app/Http/Controllers/TransactionController.php:13
 * @route '/b/{business}/transactions'
 */
TransactionControllerForm.get = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: TransactionController.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\TransactionController::__invoke
 * @see app/Http/Controllers/TransactionController.php:13
 * @route '/b/{business}/transactions'
 */
TransactionControllerForm.head = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: TransactionController.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        },
    }),
    method: 'get',
});

TransactionController.form = TransactionControllerForm;

export default TransactionController;
