"use client";

type CartSuccessProps = {
    onContinue: () => void;
};

export default function CartSuccess({
    onContinue,
}: CartSuccessProps) {
    return (
        <div className="flex flex-1 flex-col items-center justify-center px-5 text-center">
            <div className="text-5xl text-green-600">✓</div>

            <h3 className="mt-5 text-xl font-bold">
                Đặt hàng thành công!
            </h3>

            <p className="mt-2 text-sm text-zinc-500">
                Cảm ơn bạn đã mua hàng.
            </p>

            <button
                onClick={onContinue}
                className="mt-6 rounded-full bg-[#c85a32] px-6 py-3 font-bold text-white"
            >
                Tiếp tục mua sắm
            </button>
        </div>
    );
}