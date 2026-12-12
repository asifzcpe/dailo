import {
    queryParams,
    type RouteQueryOptions,
    type RouteDefinition,
    type RouteFormDefinition,
    applyUrlDefaults,
} from './../../../../wayfinder';
/**
 * @see \App\Http\Controllers\DashboardController::__invoke
 * @see app/Http/Controllers/DashboardController.php:15
 * @route '/b/{business}'
 */
const DashboardController = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: DashboardController.url(args, options),
    method: 'get',
});

DashboardController.definition = {
    methods: ['get', 'head'],
    url: '/b/{business}',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\DashboardController::__invoke
 * @see app/Http/Controllers/DashboardController.php:15
 * @route '/b/{business}'
 */
DashboardController.url = (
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
        DashboardController.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\DashboardController::__invoke
 * @see app/Http/Controllers/DashboardController.php:15
 * @route '/b/{business}'
 */
DashboardController.get = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: DashboardController.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\DashboardController::__invoke
 * @see app/Http/Controllers/DashboardController.php:15
 * @route '/b/{business}'
 */
DashboardController.head = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: DashboardController.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\DashboardController::__invoke
 * @see app/Http/Controllers/DashboardController.php:15
 * @route '/b/{business}'
 */
const DashboardControllerForm = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: DashboardController.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\DashboardController::__invoke
 * @see app/Http/Controllers/DashboardController.php:15
 * @route '/b/{business}'
 */
DashboardControllerForm.get = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: DashboardController.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\DashboardController::__invoke
 * @see app/Http/Controllers/DashboardController.php:15
 * @route '/b/{business}'
 */
DashboardControllerForm.head = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: DashboardController.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        },
    }),
    method: 'get',
});

DashboardController.form = DashboardControllerForm;

export default DashboardController;
