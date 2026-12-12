import {
    queryParams,
    type RouteQueryOptions,
    type RouteDefinition,
    type RouteFormDefinition,
    applyUrlDefaults,
    validateParameters,
} from './../../wayfinder';
/**
 * @see \App\Http\Controllers\ReportController::daily
 * @see app/Http/Controllers/ReportController.php:17
 * @route '/b/{business}/reports'
 */
export const daily = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: daily.url(args, options),
    method: 'get',
});

daily.definition = {
    methods: ['get', 'head'],
    url: '/b/{business}/reports',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\ReportController::daily
 * @see app/Http/Controllers/ReportController.php:17
 * @route '/b/{business}/reports'
 */
daily.url = (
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
        daily.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\ReportController::daily
 * @see app/Http/Controllers/ReportController.php:17
 * @route '/b/{business}/reports'
 */
daily.get = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: daily.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ReportController::daily
 * @see app/Http/Controllers/ReportController.php:17
 * @route '/b/{business}/reports'
 */
daily.head = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: daily.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\ReportController::daily
 * @see app/Http/Controllers/ReportController.php:17
 * @route '/b/{business}/reports'
 */
const dailyForm = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: daily.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ReportController::daily
 * @see app/Http/Controllers/ReportController.php:17
 * @route '/b/{business}/reports'
 */
dailyForm.get = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: daily.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ReportController::daily
 * @see app/Http/Controllers/ReportController.php:17
 * @route '/b/{business}/reports'
 */
dailyForm.head = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: daily.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        },
    }),
    method: 'get',
});

daily.form = dailyForm;

/**
 * @see \App\Http\Controllers\ReportController::monthly
 * @see app/Http/Controllers/ReportController.php:29
 * @route '/b/{business}/reports/monthly'
 */
export const monthly = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: monthly.url(args, options),
    method: 'get',
});

monthly.definition = {
    methods: ['get', 'head'],
    url: '/b/{business}/reports/monthly',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\ReportController::monthly
 * @see app/Http/Controllers/ReportController.php:29
 * @route '/b/{business}/reports/monthly'
 */
monthly.url = (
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
        monthly.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\ReportController::monthly
 * @see app/Http/Controllers/ReportController.php:29
 * @route '/b/{business}/reports/monthly'
 */
monthly.get = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: monthly.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ReportController::monthly
 * @see app/Http/Controllers/ReportController.php:29
 * @route '/b/{business}/reports/monthly'
 */
monthly.head = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: monthly.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\ReportController::monthly
 * @see app/Http/Controllers/ReportController.php:29
 * @route '/b/{business}/reports/monthly'
 */
const monthlyForm = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: monthly.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ReportController::monthly
 * @see app/Http/Controllers/ReportController.php:29
 * @route '/b/{business}/reports/monthly'
 */
monthlyForm.get = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: monthly.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ReportController::monthly
 * @see app/Http/Controllers/ReportController.php:29
 * @route '/b/{business}/reports/monthly'
 */
monthlyForm.head = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: monthly.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        },
    }),
    method: 'get',
});

monthly.form = monthlyForm;

/**
 * @see \App\Http\Controllers\ReportController::yearly
 * @see app/Http/Controllers/ReportController.php:38
 * @route '/b/{business}/reports/yearly'
 */
export const yearly = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: yearly.url(args, options),
    method: 'get',
});

yearly.definition = {
    methods: ['get', 'head'],
    url: '/b/{business}/reports/yearly',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\ReportController::yearly
 * @see app/Http/Controllers/ReportController.php:38
 * @route '/b/{business}/reports/yearly'
 */
yearly.url = (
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
        yearly.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\ReportController::yearly
 * @see app/Http/Controllers/ReportController.php:38
 * @route '/b/{business}/reports/yearly'
 */
yearly.get = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: yearly.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ReportController::yearly
 * @see app/Http/Controllers/ReportController.php:38
 * @route '/b/{business}/reports/yearly'
 */
yearly.head = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: yearly.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\ReportController::yearly
 * @see app/Http/Controllers/ReportController.php:38
 * @route '/b/{business}/reports/yearly'
 */
const yearlyForm = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: yearly.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ReportController::yearly
 * @see app/Http/Controllers/ReportController.php:38
 * @route '/b/{business}/reports/yearly'
 */
yearlyForm.get = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: yearly.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ReportController::yearly
 * @see app/Http/Controllers/ReportController.php:38
 * @route '/b/{business}/reports/yearly'
 */
yearlyForm.head = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: yearly.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        },
    }),
    method: 'get',
});

yearly.form = yearlyForm;

/**
 * @see \App\Http\Controllers\ReportController::staff
 * @see app/Http/Controllers/ReportController.php:47
 * @route '/b/{business}/reports/staff/{staff?}'
 */
export const staff = (
    args:
        | { business: number | { id: number }; staff?: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: staff.url(args, options),
    method: 'get',
});

staff.definition = {
    methods: ['get', 'head'],
    url: '/b/{business}/reports/staff/{staff?}',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\ReportController::staff
 * @see app/Http/Controllers/ReportController.php:47
 * @route '/b/{business}/reports/staff/{staff?}'
 */
staff.url = (
    args:
        | { business: number | { id: number }; staff?: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
) => {
    if (Array.isArray(args)) {
        args = {
            business: args[0],
            staff: args[1],
        };
    }

    args = applyUrlDefaults(args);

    validateParameters(args, ['staff']);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
        staff: typeof args.staff === 'object' ? args.staff.id : args.staff,
    };

    return (
        staff.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace('{staff?}', parsedArgs.staff?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\ReportController::staff
 * @see app/Http/Controllers/ReportController.php:47
 * @route '/b/{business}/reports/staff/{staff?}'
 */
staff.get = (
    args:
        | { business: number | { id: number }; staff?: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: staff.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ReportController::staff
 * @see app/Http/Controllers/ReportController.php:47
 * @route '/b/{business}/reports/staff/{staff?}'
 */
staff.head = (
    args:
        | { business: number | { id: number }; staff?: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: staff.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\ReportController::staff
 * @see app/Http/Controllers/ReportController.php:47
 * @route '/b/{business}/reports/staff/{staff?}'
 */
const staffForm = (
    args:
        | { business: number | { id: number }; staff?: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: staff.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ReportController::staff
 * @see app/Http/Controllers/ReportController.php:47
 * @route '/b/{business}/reports/staff/{staff?}'
 */
staffForm.get = (
    args:
        | { business: number | { id: number }; staff?: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: staff.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ReportController::staff
 * @see app/Http/Controllers/ReportController.php:47
 * @route '/b/{business}/reports/staff/{staff?}'
 */
staffForm.head = (
    args:
        | { business: number | { id: number }; staff?: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: staff.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        },
    }),
    method: 'get',
});

staff.form = staffForm;

const reports = {
    daily: Object.assign(daily, daily),
    monthly: Object.assign(monthly, monthly),
    yearly: Object.assign(yearly, yearly),
    staff: Object.assign(staff, staff),
};

export default reports;
