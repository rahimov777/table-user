import React, { useEffect, useState } from "react";
import {
  AddData,
  CheckData,
  DeleteData,
  DelImageData,
  EditData,
  GetData,
} from "./reducers/todo";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { DialogClose } from "@radix-ui/react-dialog";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Trash } from "lucide-react";

const App = () => {
  const { data, isLoading } = useSelector((state) => state.todoSlice);
  const dispatch = useDispatch();
  const { register, handleSubmit } = useForm();
  const {
    register: registerEdit,
    handleSubmit: handleSubmitEdit,
    reset: resetEdit,
  } = useForm();
  const [idx, setIdx] = useState(null);
  const [idxImage, setIdxImage] = useState(null);
  const [inpValueSearch, setInpValueSearch] = useState("");
  const [inpValueSelect, setInpValueSelect] = useState("all");

  useEffect(() => {
    dispatch(GetData());
  }, []);

  const onSubmitAdd = (formData) => {
    const formDataAdd = new FormData();
    formDataAdd.append("name", formData.name);
    formDataAdd.append("description", formData.description);
    for (let i = 0; i < formData.images.length; i++) {
      formDataAdd.append("images", formData.images[i]);
    }
    dispatch(AddData(formDataAdd));
  };

  const onSubmitEdit = (formData) => {
    let newUser = {
      id: idx,
      name: formData.name,
      description: formData.description,
    };
    dispatch(EditData(newUser));
  };

  let handleAddImage = (e) => {
    console.log(e.target);

    let formData = new FormData();
    for (let i = 0; i < e.target.img.files.length; i++) {
      formData.append(`images[${i}]`, e.target.img.files[i]);
    }
    dispatch(AddData(formData));
  };

  if (isLoading) {
    return (
      <div className="text-[50px] w-full h-screen bg-gray-900 text-white font-bold flex justify-center items-center">
        <h1>Loading...</h1>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-[10px] m-[10px]">
        <Select value={inpValueSelect} onValueChange={setInpValueSelect}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="true">Active</SelectItem>
            <SelectItem value="false">Inactive</SelectItem>
          </SelectContent>
        </Select>
        <Input
          value={inpValueSearch}
          onChange={(e) => setInpValueSearch(e.target.value)}
          className="w-[200px] m-[10px]"
          placeholder="Search..."
        />
        <Dialog>
          <DialogTrigger asChild>
            <Button className="m-[20px]" variant="outline">
              Add User
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add User</DialogTitle>
            </DialogHeader>
            <DialogDescription>
              <form
                className="flex flex-col gap-4"
                onSubmit={handleSubmit(onSubmitAdd)}
                action=""
              >
                <Input
                  {...register("name", { required: "Name is required" })}
                  placeholder="Name"
                />
                <Input
                  {...register("description", {
                    required: "Description is required",
                  })}
                  placeholder="Description"
                />
                <Input
                  type="file"
                  {...register("images", { required: "Image is required" })}
                />
                <DialogClose className="flex gap-4 justify-end">
                  <Button variant="outline">Cancel</Button>
                  <Button type="submit">Add User</Button>
                </DialogClose>
              </form>
            </DialogDescription>
          </DialogContent>
        </Dialog>
      </div>

      <Table className="mt-[10px]">
        <TableCaption>A list of your recent invoices.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Profile</TableHead>
            <TableHead className="w-[100px]">Name</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Descrition</TableHead>
            <TableHead>isCompleted</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data
            .filter((el) => {
              if (inpValueSelect == "all") {
                return true;
              }
              if (inpValueSelect == "true") {
                return el.isCompleted == true;
              }
              if (inpValueSelect == "false") {
                return el.isCompleted == false;
              } else {
                return true;
              }
            })
            .filter((el) =>
              el.name.toLowerCase().includes(inpValueSearch.toLocaleLowerCase())
            )
            .map((el) => (
              <TableRow key={el.id}>
                {el.images.map((img) => {
                  return (
                    <div className="">
                      <img
                        src={`http://37.27.29.18:8001/images/${img.imageName}`}
                        className="w-[80px] h-[80px] mt-[10px] mb-[10px] rounded-[100%]"
                        alt=""
                      />
                      <button onClick={() => dispatch(DelImageData(img.id))}>
                        <Trash />
                      </button>
                    </div>
                  );
                })}
                <TableCell className="font-medium">{el.name}</TableCell>
                <TableCell>
                  {el.isCompleted ? (
                    <h2 className="w-[100px] h-[30px] flex justify-center items-center rounded-[5px] bg-green-500 text-white font-bold">
                      Active
                    </h2>
                  ) : (
                    <h2 className="w-[100px] h-[30px] flex justify-center items-center rounded-[5px] bg-red-500 text-white font-bold">
                      Inactive
                    </h2>
                  )}
                </TableCell>
                <TableCell>{el.description}</TableCell>
                <TableCell>
                  <Checkbox
                    checked={el.isCompleted}
                    onCheckedChange={(e) =>
                      dispatch(CheckData({ ...el, isCompleted: e }))
                    }
                  />
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    className="cursor-pointer"
                    onClick={() => dispatch(DeleteData(el.id))}
                    variant="destructive"
                  >
                    Delete
                  </Button>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        onClick={() => {
                          setIdx(el.id);
                          resetEdit({
                            name: el.name,
                            description: el.description,
                          });
                        }}
                        className="m-[20px]"
                        variant="outline"
                      >
                        Edit
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Edit {el.name}</DialogTitle>
                      </DialogHeader>
                      <DialogDescription>
                        <form
                          className="flex flex-col gap-4"
                          onSubmit={handleSubmitEdit(onSubmitEdit)}
                          action=""
                        >
                          <Input
                            {...registerEdit("name", {
                              required: "Name is required",
                            })}
                            placeholder="Name"
                          />
                          <Input
                            {...registerEdit("description", {
                              required: "Description is required",
                            })}
                            placeholder="Description"
                          />
                          <DialogClose className="flex gap-4 justify-end">
                            <Button variant="outline">Cancel</Button>
                            <Button type="submit">Add User</Button>
                          </DialogClose>
                        </form>
                      </DialogDescription>
                    </DialogContent>
                  </Dialog>
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button>Info</Button>
                    </SheetTrigger>
                    <SheetContent>
                      <SheetHeader>
                        <SheetTitle>Info profile</SheetTitle>
                        <SheetDescription>
                          Make changes to your profile here. Click save when
                          you&apos;re done.
                        </SheetDescription>
                      </SheetHeader>
                      <div className="grid flex-1 auto-rows-min gap-6 px-4">
                        <div className="grid gap-3">
                          <h1 className="font-bold">
                            {el.images.map((img) => {
                              return (
                                <div className="">
                                  <img
                                    src={`http://37.27.29.18:8001/images/${img.imageName}`}
                                    className="rounded-[5px]"
                                    alt=""
                                  />
                                </div>
                              );
                            })}
                          </h1>
                        </div>
                        <div className="grid gap-3">
                          <h1 className="font-bold">
                            Name: <span className="font-normal">{el.name}</span>
                          </h1>
                        </div>
                        <div className="grid gap-3">
                          <h1 className="font-bold">
                            Description:{" "}
                            <span className="font-normal">
                              {el.description}
                            </span>
                          </h1>
                        </div>
                      </div>
                      <SheetFooter>
                        <SheetClose asChild>
                          <Button variant="outline">Close</Button>
                        </SheetClose>
                      </SheetFooter>
                    </SheetContent>
                  </Sheet>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        onClick={() => setIdxImage(el.id)}
                        className="ml-[10px]"
                        variant="secondary"
                      >
                        ADD IMAGE
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogDescription>
                          <DialogTitle>Are you absolutely sure?</DialogTitle>
                        </DialogDescription>
                      </DialogHeader>
                      <form onSubmit={handleAddImage} action="">
                        <Input name="img" type="file" />
                        <Button type="submit">Add</Button>
                        <DialogClose>
                          <Button className="w-[100%]" variant="outline">
                            Cancel
                          </Button>
                        </DialogClose>
                      </form>
                    </DialogContent>
                  </Dialog>
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>Total</TableCell>
            <TableCell className="text-right">$2,500.00</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
};

export default App;
