import {
    queryParams,
    type RouteQueryOptions,
    type RouteDefinition,
    type RouteFormDefinition,
    applyUrlDefaults,
} from './../../wayfinder';
/**
 * @see \App\Http\Controllers\StaffPaymentController::create
 * @see app/Http/Controllers/StaffPaymentController.php:24
 * @route '/b/{business}/staff/{staff}/pay'
 */
export const create = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
});

create.definition = {
    methods: ['get', 'head'],
    url: '/b/{business}/staff/{staff}/pay',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\StaffPaymentController::create
 * @see app/Http/Controllers/StaffPaymentController.php:24
 * @route '/b/{business}/staff/{staff}/pay'
 */
create.url = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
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

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
        staff: typeof args.staff === 'object' ? args.staff.id : args.staff,
    };

    return (
        create.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace('{staff}', parsedArgs.staff.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\StaffPaymentController::create
 * @see app/Http/Controllers/StaffPaymentController.php:24
 * @route '/b/{business}/staff/{staff}/pay'
 */
create.get = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\StaffPaymentController::create
 * @see app/Http/Controllers/StaffPaymentController.php:24
 * @route '/b/{business}/staff/{staff}/pay'
 */
create.head = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: create.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\StaffPaymentController::create
 * @see app/Http/Controllers/StaffPaymentController.php:24
 * @route '/b/{business}/staff/{staff}/pay'
 */
const createForm = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: create.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\StaffPaymentController::create
 * @see app/Http/Controllers/StaffPaymentController.php:24
 * @route '/b/{business}/staff/{staff}/pay'
 */
createForm.get = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: create.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\StaffPaymentController::create
 * @see app/Http/Controllers/StaffPaymentController.php:24
 * @route '/b/{business}/staff/{staff}/pay'
 */
createForm.head = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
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
 * @see \App\Http\Controllers\StaffPaymentController::store
 * @see app/Http/Controllers/StaffPaymentController.php:42
 * @route '/b/{business}/staff/{staff}/pay'
 */
export const store = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
});

store.definition = {
    methods: ['post'],
    url: '/b/{business}/staff/{staff}/pay',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\StaffPaymentController::store
 * @see app/Http/Controllers/StaffPaymentController.php:42
 * @route '/b/{business}/staff/{staff}/pay'
 */
store.url = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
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

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
        staff: typeof args.staff === 'object' ? args.staff.id : args.staff,
    };

    return (
        store.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace('{staff}', parsedArgs.staff.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\StaffPaymentController::store
 * @see app/Http/Controllers/StaffPaymentController.php:42
 * @route '/b/{business}/staff/{staff}/pay'
 */
store.post = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\StaffPaymentController::store
 * @see app/Http/Controllers/StaffPaymentController.php:42
 * @route '/b/{business}/staff/{staff}/pay'
 */
const storeForm = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\StaffPaymentController::store
 * @see app/Http/Controllers/StaffPaymentController.php:42
 * @route '/b/{business}/staff/{staff}/pay'
 */
storeForm.post = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
});

store.form = storeForm;

/**
 * @see \App\Http\Controllers\StaffPaymentController::voidMethod
 * @see app/Http/Controllers/StaffPaymentController.php:51
 * @route '/b/{business}/payments/{staffPayment}/void'
 */
export const voidMethod = (
    args:
        | {
              business: number | { id: number };
              staffPayment: number | { id: number };
          }
        | [
              business: number | { id: number },
              staffPayment: number | { id: number },
          ],
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: voidMethod.url(args, options),
    method: 'post',
});

voidMethod.definition = {
    methods: ['post'],
    url: '/b/{business}/payments/{staffPayment}/void',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\StaffPaymentController::voidMethod
 * @see app/Http/Controllers/StaffPaymentController.php:51
 * @route '/b/{business}/payments/{staffPayment}/void'
 */
voidMethod.url = (
    args:
        | {
              business: number | { id: number };
              staffPayment: number | { id: number };
          }
        | [
              business: number | { id: number },
              staffPayment: number | { id: number },
          ],
    options?: RouteQueryOptions,
) => {
    if (Array.isArray(args)) {
        args = {
            business: args[0],
            staffPayment: args[1],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
        staffPayment:
            typeof args.staffPayment === 'object'
                ? args.staffPayment.id
                : args.staffPayment,
    };

    return (
        voidMethod.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace('{staffPayment}', parsedArgs.staffPayment.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\StaffPaymentController::voidMethod
 * @see app/Http/Controllers/StaffPaymentController.php:51
 * @route '/b/{business}/payments/{staffPayment}/void'
 */
voidMethod.post = (
    args:
        | {
              business: number | { id: number };
              staffPayment: number | { id: number };
          }
        | [
              business: number | { id: number },
              staffPayment: number | { id: number },
          ],
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: voidMethod.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\StaffPaymentController::voidMethod
 * @see app/Http/Controllers/StaffPaymentController.php:51
 * @route '/b/{business}/payments/{staffPayment}/void'
 */
const voidMethodForm = (
    args:
        | {
              business: number | { id: number };
              staffPayment: number | { id: number };
          }
        | [
              business: number | { id: number },
              staffPayment: number | { id: number },
          ],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: voidMethod.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\StaffPaymentController::voidMethod
 * @see app/Http/Controllers/StaffPaymentController.php:51
 * @route '/b/{business}/payments/{staffPayment}/void'
 */
voidMethodForm.post = (
    args:
        | {
              business: number | { id: number };
              staffPayment: number | { id: number };
          }
        | [
              business: number | { id: number },
              staffPayment: number | { id: number },
          ],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: voidMethod.url(args, options),
    method: 'post',
});

voidMethod.form = voidMethodForm;

const payments = {
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    void: Object.assign(voidMethod, voidMethod),
};

export default payments;
